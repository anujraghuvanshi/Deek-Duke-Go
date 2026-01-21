import { call, put, takeLatest } from "redux-saga/effects"
import axios from "axios"
import { LOAD_ORDERS, SEND_ORDER, Cancel_Order_Request, ORDERS_LOADED_ERROR } from "../actionTypes"
import { APIS, ORGANIZATION_ID, CHANNEL_ID, API_STATUS_OK } from "../../api/ApiList"
import { dataAppender, orderItemsAppender } from "../../api/RequestMaker"
import { getLoyaltyId } from "../../components/utils/CartSetter"
import store from "../store"
import {
  timeInterval,
  loadOrders,
  setSelectedInstruction,
  setSpecialInstruction,
  emptyCart,
  LoyalityDetail,
  PromoText,
} from "../actions"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import moment from "moment"
import get from "lodash.get"
import { AppEventsLogger } from "react-native-fbsdk"
import BackgroundTimer from "react-native-background-timer"
import { Platform } from "react-native"
var timeId

export function* loadOrderWorker() {
  try {
    const userDetails = JSON.parse(yield call(getLoyaltyId))
    const responce = yield call(
      axios.get,
      `${APIS.GET_ORDER_COUNT}/?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    // console.log("responce order", responce.data.data)

    yield put({ type: "ORDERS_LOADED", payload: responce.data.data })
  } catch (error) {
    console.log("error", error)
    yield put({ type: ORDERS_LOADED_ERROR })
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* loadOrderWatcher() {
  yield takeLatest(LOAD_ORDERS, loadOrderWorker)
}

export function* sendOrderWorker(action) {
  const {
    cartItems,
    orderDetails,
    selectedAddress,
    paymentObj,
    totalAmount,
    DeliveryCharge,
    onlineCurrency,
    specialSetInstruction,
    needChanges,
    saveCard,
    selectedCard,
    changeTime,
    promo,
  } = action.payload

  console.log(" action.payload", action.payload, orderDetails)
  console.log(
    "Selected Card",
    paymentObj.filter(e => e.Category === "credit"),
    onlineCurrency,
  )

  let needChangeObj

  if (needChanges) {
    needChangeObj = {
      ...instrucTionObject,
      ItemName: `Bring Change : ${needChanges.Title} LL`,
      PLU: needChanges.PLU,
    }
  }

  let instructionArr = [...specialSetInstruction]

  instructionArr = instructionArr.map(e => {
    let obj = {
      ...instrucTionObject,
      ItemName: e.Title,
      PLU: e.PLU,
    }

    e = obj

    return { item: { ...e }, qty: 1 }
  })

  if (needChangeObj) {
    instructionArr = [...instructionArr, { item: needChangeObj, qty: 1, PLU: needChangeObj.PLU }]
  }

  let dformat = moment(orderDetails.date).format("YYYY-MM-DD HH:mm:ss")
  let orderTime = moment().format("YYYY-MM-DD HH:mm:ss")

  const userDetails = JSON.parse(yield call(getLoyaltyId))
  let requestOptions
  if (promo !== undefined) {
    // requestOptions = yield dataAppender([
    //   { LoyaltyId: parseInt(userDetails.details.LoyaltyId) },
    //   { OrderDate: orderTime },
    //   { ScheduleOrder: orderDetails.changeTime === false ? null : dformat },
    //   { schedule: orderDetails.changeTime },
    //   { DepartmentName: " " },
    //   // { DepartmentName: selectedAddress.CompanyName || "Default" },
    //   { DepartmentId: selectedAddress.ID || 0 },
    //   { CardNumber: 0 },
    //   { AddressId: selectedAddress.ID },
    //   { TotalPrice: totalAmount },
    //   { Instructions: orderDetails.instruction !== undefined ? orderDetails.instruction : "" },
    //   { FirstName: userDetails.details.FirstName },
    //   { LastName: userDetails.details.LastName },
    //   { Mobile: selectedAddress.Phone },
    //   { Line1: selectedAddress.Line1 },
    //   { Line2: selectedAddress.Line2 },
    //   { City: selectedAddress.CityName },
    //   { Province: selectedAddress.ProvinceName },
    //   { Apartment: selectedAddress.AptNumber },
    //   { AddressType: selectedAddress.TypeName },
    //   { PaymentType: "Cash" },
    //   { Status: "pending" },
    //   { token: userDetails.token },
    //   { DeliveryCharge: DeliveryCharge || 0 },
    //   {
    //     OnlineCurrency: get(selectedCard, "Currency")
    //       ? get(selectedCard, "Currency")
    //       : paymentObj.filter(e => e.Category === "credit")
    //       ? onlineCurrency || "LBP"
    //       : "LBP",
    //   },
    //   { XLocation: get(selectedAddress, "YLocation", "") },
    //   { YLocation: get(selectedAddress, "XLocation", "") },
    // ])

    requestOptions = new FormData()
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("OrderDate", orderTime)
    requestOptions.append("ScheduleOrder", orderDetails.changeTime === false ? null : dformat)
    requestOptions.append("schedule", orderDetails.changeTime)
    requestOptions.append("DepartmentName", " ")
    requestOptions.append("DepartmentId", selectedAddress.ID || 0)
    requestOptions.append("CardNumber", 0)
    requestOptions.append("AddressId", selectedAddress.ID)
    requestOptions.append("TotalPrice", totalAmount)
    requestOptions.append(
      "Instructions",
      orderDetails.instruction !== undefined ? orderDetails.instruction : "",
    )
    requestOptions.append("FirstName", userDetails.details.FirstName)
    requestOptions.append("LastName", userDetails.details.LastName)
    requestOptions.append("Mobile", selectedAddress.Phone)
    requestOptions.append("Line1", selectedAddress.Line1)
    requestOptions.append("Line2", selectedAddress.Line2)
    requestOptions.append("City", selectedAddress.CityName)
    requestOptions.append("Province", 'PROVINCE')
    requestOptions.append("Apartment", selectedAddress.AptNumber)
    requestOptions.append("AddressType", selectedAddress.TypeName)
    requestOptions.append("PaymentType", "Cash")
    requestOptions.append("Status", "pending")
    requestOptions.append("token", userDetails.token)
    requestOptions.append("DeliveryCharge", DeliveryCharge || 0)

    requestOptions.append(
      "OnlineCurrency",
      get(selectedCard, "Currency")
        ? get(selectedCard, "Currency")
        : paymentObj.filter(e => e.Category === "credit")
        ? onlineCurrency || "LBP"
        : "LBP",
    )
    requestOptions.append("YLocation", get(selectedAddress, "YLocation", ""))
    requestOptions.append("XLocation", get(selectedAddress, "XLocation", ""))
    requestOptions.append("organization_id", ORGANIZATION_ID)
    requestOptions.append("channel_id", CHANNEL_ID)
  } else {
    requestOptions = new FormData()
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("OrderDate", moment().format("YYYY-MM-DD HH:mm:ss"))
    requestOptions.append("ScheduleOrder", orderDetails.changeTime === false ? null : dformat)
    requestOptions.append("schedule", orderDetails.changeTime)
    requestOptions.append("DepartmentName", " ")
    requestOptions.append("DepartmentId", selectedAddress.ID || 0)
    requestOptions.append("CardNumber", 0)
    requestOptions.append("AddressId", selectedAddress.ID)
    requestOptions.append("TotalPrice", totalAmount)
    requestOptions.append(
      "Instructions",
      orderDetails.instruction !== undefined ? orderDetails.instruction : "",
    )
    requestOptions.append("FirstName", userDetails.details.FirstName)
    requestOptions.append("LastName", userDetails.details.LastName)
    requestOptions.append("Mobile", selectedAddress.Phone)
    requestOptions.append("Line1", selectedAddress.Line1)
    requestOptions.append("Line2", selectedAddress.Line2)
    requestOptions.append("City", selectedAddress.CityName)
    requestOptions.append("Province", 'PROVINCE')
    requestOptions.append("Apartment", selectedAddress.AptNumber)
    requestOptions.append("AddressType", selectedAddress.TypeName)
    requestOptions.append("PaymentType", "Cash")
    requestOptions.append("Status", "pending")
    requestOptions.append("token", userDetails.token)
    requestOptions.append("DeliveryCharge", DeliveryCharge || 0)

    requestOptions.append(
      "OnlineCurrency",
      get(selectedCard, "Currency")
        ? get(selectedCard, "Currency")
        : paymentObj.filter(e => e.Category === "credit")
        ? onlineCurrency || "LBP"
        : "LBP",
    )
    requestOptions.append("YLocation", get(selectedAddress, "YLocation", ""))
    requestOptions.append("XLocation", get(selectedAddress, "XLocation", ""))
    requestOptions.append("organization_id", ORGANIZATION_ID)
    requestOptions.append("channel_id", CHANNEL_ID)

    // requestOptions = yield dataAppender([
    //   { LoyaltyId: userDetails.details.LoyaltyId },
    //   { OrderDate: moment().format("YYYY-MM-DD HH:mm:ss") },
    //   { ScheduleOrder: orderDetails.changeTime === false ? null : dformat },
    //   { schedule: orderDetails.changeTime },
    //   { DepartmentName: " " },
    //   // { DepartmentName: selectedAddress.CompanyName || "Default" },
    //   { DepartmentId: selectedAddress.ID || 0 },
    //   { CardNumber: 0 },
    //   { AddressId: selectedAddress.ID },
    //   { TotalPrice: totalAmount },
    //   { Instructions: orderDetails.instruction !== undefined ? orderDetails.instruction : "" },
    //   { FirstName: userDetails.details.FirstName },
    //   { LastName: userDetails.details.LastName },
    //   { Mobile: selectedAddress.Phone },
    //   { Line1: selectedAddress.Line1 },
    //   { Line2: selectedAddress.Line2 },
    //   { City: selectedAddress.CityName },
    //   { Province: selectedAddress.ProvinceName },
    //   { Apartment: selectedAddress.AptNumber },
    //   { AddressType: selectedAddress.TypeName },
    //   { PaymentType: "Cash" },
    //   { Status: "pending" },
    //   { token: userDetails.token },
    //   { DeliveryCharge: DeliveryCharge || 0 },
    //   {
    //     OnlineCurrency: get(selectedCard, "Currency")
    //       ? get(selectedCard, "Currency")
    //       : paymentObj.filter(e => e.Category === "credit")
    //       ? onlineCurrency || "LBP"
    //       : "LBP",
    //   },
    //   { XLocation: get(selectedAddress, "YLocation", "") },
    //   { XLocation: get(selectedAddress, "XLocation", "") },
    // ])
  }

  const paymentParts = [
    "Settlement",
    "Currency",
    "Category",
    "PaymentTypeId",
    "SaveCard",
    "CardToken",
    "ConfirmationCode",
  ]
  const promotions = [
    "PromotionId",
    "PromotionAccessType",
    // "OrderItemId",
    "reason",
    "ItemPlu",
    "DiscountValue",
    "DiscountType",
  ]

  let tempArr = []

  Array.from(cartItems).map(e => {
    e.item.ParentPLU = "0"
    tempArr.push(e)
    if (e.item.addOnItems)
      e.item.addOnItems.forEach(element => {
        element.item.ItemName = element.item.ModifierName
        element.item.ItemType = 2
        element.item.ParentPLU = e.item.PLU
        tempArr.push(element)
      })
  })

  let formdata = yield orderItemsAppender(
    // requestOptions.body,
    requestOptions,
    [...tempArr, ...instructionArr],
    "Items",
  )

  console.log("paymentObj", paymentObj, "FORM DATA <>><><><><", formdata, "PROMO", promo)

  if (!paymentObj.length) {
    alert("Please select payments")
    yield put({ type: "ORDER_PLACE_FAILED", payload: false })
    return null
  } else if (paymentObj.length) {
    let inputAmount = paymentObj.reduce((acc, item) => acc + Number(item.Settlement), 0)
    if (inputAmount < totalAmount) {
      alert("Selected amount is less than totalamount")
      yield put({ type: "ORDER_PLACE_FAILED", payload: false })
      return null
    }
  }
  console.log("PROMO ARRAY === ==== =====", promo)
  formdata = yield orderItemsAppender(formdata, [...paymentObj], "paymentParts", paymentParts)
  if (promo !== undefined && promo.PromoCheck.length > 0) {
    const promotionss = [
      "PromotionId",
      "PromotionAccessType",
      // "OrderItemId",
      "reason",
      // "ItemPlu",
      "DiscountValue",
      "DiscountType",
      "CouponId",
    ]
    formdata = yield orderItemsAppender(formdata, [...promo.PromoCheck], "Promotions", promotionss)
  } else if (promo !== undefined && promo.PromoItems.length > 0) {
    formdata = yield orderItemsAppender(formdata, [...promo.PromoItems], "Promotions", promotions)
  }
  // promo !== undefined && promo.PromoCheck.length > 0 ?
  //   formdata = yield orderItemsAppender(formdata, [...promo.PromoCheck], "promotions", promotions)
  //   :
  //   formdata = yield orderItemsAppender(formdata, [...promo.PromoItems], "promotions", promotions)

  console.log("FORMDATA", formdata)

  // formdata = yield orderItemsAppender(
  //   formdata,
  //   [
  //     [
  //       {
  //         Settlement: action.payload.totalAmount,
  //         Currency: get(selectedCard, "Currency")
  //           ? get(selectedCard, "Currency")
  //           : get(paymentObj, "Label") == "Online Payment"
  //           ? onlineCurrency || "LBP"
  //           : "LBP",
  //         Category: paymentObj.Name,
  //         PaymentTypeId: paymentObj.POSCode || "224",
  //         SaveCard: saveCard ? "1" : "0",
  //         CardToken: get(selectedCard, "Token", ""),
  //       },
  //     ],
  //   ],
  //   "paymentParts",
  //   paymentParts,
  // )

  const finalRequestData = {
    method: "POST",
    body: formdata,
    redirect: "follow",
  }

  console.log("finalRequestData ===== ====== ======", finalRequestData)

  const { cancelInterval } = store.getState().settings

  try {
    const responce = yield call(async () => {
      return fetch(APIS.PUT_ORDER, finalRequestData).then(response => response.json())
    })
    console.log("responce for ORDER====== ====== =====", responce)
    if (responce.status == API_STATUS_OK) {
      yield put({ type: "ORDER_SUCCESSFULY_PLACED", payload: responce })
      store.dispatch(PromoText({ code: "" }))

      AppEventsLogger.logPurchase(
        totalAmount,
        get(selectedCard, "Currency")
          ? get(selectedCard, "Currency")
          : get(paymentObj, "Label") == "Online Payment"
          ? onlineCurrency || "LBP"
          : "LBP",
      )

      if (!responce.PaymentURL) {
        store.dispatch(emptyCart())
        store.dispatch(setSelectedInstruction([]))
        store.dispatch(setSpecialInstruction(""))
        store.dispatch(LoyalityDetail())
      }

      let timeLeft = Number(cancelInterval) || 60
      // Platform.OS = 'ios' ?
      // var dt = new Date()
      // dt.setSeconds(dt.getSeconds() - timeLeft)
      // console.log("DT === ===== ==== ==== ====", dt)
      // BackgroundTimer.start()
      // timeId = BackgroundTimer.setInterval(() => {
      //   if (timeLeft === 0) {
      //     clearInterval(timeId)
      //     store.dispatch(timeInterval(timeLeft))
      //     BackgroundTimer.stopBackgroundTimer();
      //     BackgroundTimer.stop()
      //   } else {
      //     timeLeft--
      //     store.dispatch(timeInterval(timeLeft))
      //   }
      //   // BackgroundTimer.stop()
      // }, 1000)
      // BackgroundTimer.start()
      timeId = setInterval(() => {
        let diffOrderTime = moment(orderTime)
        let realTime = moment()

        let diffTime = realTime.diff(diffOrderTime, "seconds")

        console.log(timeLeft, ">>>>>>>>>>>>>>>>>>>")

        if (timeLeft === 0) {
          clearInterval(timeId)
          store.dispatch(timeInterval(timeLeft))
        } else {
          console.log(
            "MOMENT ==== === ===",
            orderTime,
            "ORDER ==== ==== ====",
            moment().format("YYYY-MM-DD HH:mm:ss"),
          )
          if (diffTime > 60) {
            clearInterval(timeId)
            console.log(diffTime, "---------------------------------------------------")
            store.dispatch(timeInterval(0))
          } else {
            timeLeft--
            let newTime = 60 - diffTime
            store.dispatch(timeInterval(newTime))
          }
        }
      }, 1000)
      // :
      // timeId = BackgroundTimer.setInterval(() => {
      //   if (timeLeft === 0) {
      //     clearInterval(timeId)
      //     store.dispatch(timeInterval(timeLeft))
      //     BackgroundTimer.clearInterval(timeId)
      //   } else {
      //     timeLeft--
      //     store.dispatch(timeInterval(timeLeft))
      //   }
      // }, 1000)
    } else {
      // Platform.OS = 'ios' ?
      //   BackgroundTimer.stopBackgroundTimer() : BackgroundTimer.clearInterval(timeId);
      yield put({ type: "ORDER_PLACE_FAILED", payload: false })
    }
  } catch (error) {
    // Platform.OS = 'ios' ?
    //   BackgroundTimer.stopBackgroundTimer() : BackgroundTimer.clearInterval(timeId);
    console.log("erroe..", error, error.response)
    yield put({ type: "ORDER_PLACE_FAILED", payload: false })
  }
}

export function* sendOrderWatcher() {
  yield takeLatest(SEND_ORDER, sendOrderWorker)
}

export function* cancelOrderWorker(action) {
  // BackgroundTimer.clearInterval(timeId)
  // BackgroundTimer.stopBackgroundTimer()
  // Platform.OS = 'ios' ?
  //   BackgroundTimer.stopBackgroundTimer() : BackgroundTimer.clearInterval(timeId);

  const userDetails = JSON.parse(yield call(getLoyaltyId))

  const { orderId } = action.payload

  try {
    const requestOptions = dataAppender([
      { OrderId: orderId },
      { LoyaltyId: userDetails.details.LoyaltyId },
      { token: userDetails.token },
      { organization_id: ORGANIZATION_ID },
      { channel_id: CHANNEL_ID },
    ])
    /* work pending to get the otp message here*/
    const responce = yield call(
      async () => {
        return fetch(APIS.CANCEL_ORDER, await requestOptions).then(response => response.json())
      } /*axios.post, APIS.SIGNUP_POST, requestOptions*/,
    )
    clearInterval(timeId)
    store.dispatch(timeInterval(0))
    AlertHelper.show("success", "Success", "Order Cancelled Successfully")
    store.dispatch(loadOrders())

    console.log("responce from cancelorder ==>", responce)
  } catch (error) {
    console.log("Error while fetching OTP", error)
  }
}
export function* cancelOrderWatcher() {
  yield takeLatest(Cancel_Order_Request, cancelOrderWorker)
}

var instrucTionObject = {
  ItemPlu: "0",
  GrossPrice: "0",
  ID: "0",
  OpenName: "1",
  ParentPLU: "0",
  Price: "0",
  Quantity: "1",
  ItemType: "1",
}
