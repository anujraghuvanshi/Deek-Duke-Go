import { Alert } from "react-native"
import { call, takeLatest, put } from "redux-saga/effects"
import AsyncStorage from "@react-native-community/async-storage"
import axios from "axios"
import {
  GET_LOYALITY_INFO_REQUEST,
  GET_LOYALITY_INFO_SUCCESS,
  GET_LOYALITY_INFO_ERROR,
  GET_LOYALITY_DETAILS_REQUEST,
  GET_LOYALITY_DETAILS_SUCCESS,
  GET_LOYALITY_DETAILS_ERROR,
  SEND_AMOUNT_REQUEST,
  SEND_VOUCHER_REQUEST,
  CONFIRM_SHARED_REQUEST,
  SEND_AMOUNT_SUCCESS,
  SEND_AMOUNT_ERROR,
  SEND_VOUCHER_SUCCESS,
  SEND_VOUCHER_ERROR,
  SCAN_QR_REQUEST,
  SCAN_QR_SUCCESS,
  SCAN_QR_ERROR,
  DINEIN_PAYEMNT_REQUEST,
  DINEIN_PAYEMNT_SUCCESS,
  DINEIN_PAYEMNT_ERROR,
  SPREAD_WORD_REQUEST,
  SPREAD_WORD_SUCCESS,
  SPREAD_WORD_ERROR,
  FB_LOGIN_REQUEST,
  FB_LOGIN_SUCCESS,
  FB_LOGIN_ERROR,
  PROMO_CODE,
  LOYALTY_CORNER_REQUEST,
  LOYALTY_CORNER_SUCCESS,
  LOYALTY_CORNER_ERROR,
  BOOST_STARS_REQUEST,
  BOOST_STARS_SUCCESS,
  BOOST_STARS_ERROR,
  SPIN_WHEEL_REQUEST,
  SPIN_WHEEL_SUCCESS,
  SPIN_WHEEL_ERROR,
  SPIN_WHEEL_WINNER_REQUEST,
  SPIN_WHEEL_WINNER_SUCCESS,
  SPIN_WHEEL_WINNER_ERROR,
  DINE_IN_PAYMENT_REQUEST,
  DINE_IN_PAYMENT_SUCCESS,
  DINE_IN_PAYMENT_ERROR,
  SEND_MONEY,
  SEND_MONEY_SUCCESS,
  SEND_MONEY_ERROR,
  VOUCHER_LIST,
  VOUCHER_LIST_SUCCESS,
  VOUCHER_LIST_ERROR,
  SHARE_VOUCHER,
  SHARE_VOUCHER_SUCCESS,
  SHARE_VOUCHER_ERROR,
  // PROMO_CODE_REQUEST,
} from "../actionTypes"
import { APIS, ORGANIZATION_ID, CHANNEL_ID, API_STATUS_OK } from "../../api/ApiList"
import moment from "moment"
import {
  getLoyaltyId,
  getCartItems,
  getCartSubtotal,
  getScanToken,
} from "../../components/utils/CartSetter"
import { dataAppender, orderItemsAppender } from "../../api/RequestMaker"
import store from "../store"
import {
  LoyalityDetail,
  getNotifications,
  PromoCode,
  PromoText,
  timeInterval,
  loadOrders,
  setSelectedInstruction,
  setSpecialInstruction,
  emptyCart,
} from "../../redux/actions"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import get from "lodash.get"
import { RootNavigation } from "../../navigation"
import { shareAppLink } from "../../utils"
import { getSystemAvailableFeatures } from "react-native-device-info"
var timeId

export function* getLoyalityDetailWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    const response = yield call(
      axios.get,
      `${APIS.LOYALITY}/?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}&Lang=en`,
    )
    console.log("loyality detail response", response)

    if (response.data.message === "success") {
      yield put({ type: GET_LOYALITY_DETAILS_SUCCESS, payload: response.data.data })
    } else {
      yield put({ type: GET_LOYALITY_DETAILS_ERROR })
    }
  } catch (error) {
    console.log("loyality Error ", error)
    yield put({ type: GET_LOYALITY_DETAILS_ERROR })
  }
}
export function* getLoyalityDetailWatcher() {
  yield takeLatest(GET_LOYALITY_DETAILS_REQUEST, getLoyalityDetailWorker)
}

export function* getLoyalityInfoWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  try {
    const response = yield call(
      axios.get,
      `${APIS.LOYALITY_INFO}?OrgId=${ORGANIZATION_ID}&ChannelId=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}&Lang=en`,
      {
        headers: {
          Authorization: `${token}`,
        },
      },
      // `${APIS.LOYALITY_INFO}/?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}&Lang=en`,
    )
    console.log("loyality response", response)

    if (response.data.message === "success") {
      yield put({ type: GET_LOYALITY_INFO_SUCCESS, payload: response.data })
    } else {
      yield put({ type: GET_LOYALITY_INFO_ERROR })
    }
  } catch (error) {
    console.log("loyality Error ", error)
    yield put({ type: GET_LOYALITY_INFO_ERROR })
  }
}
export function* getLoyalityInfoWatcher() {
  yield takeLatest(GET_LOYALITY_INFO_REQUEST, getLoyalityInfoWorker)
}
export function* sendPromoCodeWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const cartItem = JSON.parse(yield call(getCartItems))
  const PLU = cartItem.map(e => e.item.PLU)
  const AmountItem = cartItem.map(e => e.item.Price)
  const Category = cartItem[0].item.CategoryId
    ? cartItem.map(e => e.item.CategoryId)
    : cartItem.map(e => e.item.ID)
  const { code, totalAmount, handleSubTotal } = action.payload //get total amount here
  console.log("CATAGORY === ===== ====", cartItem)
  console.log("CATAGORY === ===== ====", Category)

  try {
    var formdata = new FormData()
    let new_array = {}
    for (var i = 0; i < PLU.length; i++) {
      new_array["Items[" + i + "][PLU]"] = PLU[i]
      formdata.append("Items[" + i + "][PLU]", PLU[i])
    }
    for (var j = 0; j < Category.length; j++) {
      new_array["Items[" + j + "][Category]"] = Category[j]
      formdata.append("Items[" + j + "][Category]", Category[j])
    }

    console.log("LENGTH OF PLU", totalAmount)
    formdata.append("token", userDetails.token)
    formdata.append("organization_id", ORGANIZATION_ID)
    formdata.append("channel_id", CHANNEL_ID)
    formdata.append("LoyaltyId", userDetails.details.LoyaltyId)
    formdata.append("Lang", "en")
    formdata.append("Coupons[0]", `${code}`)
    formdata.append("TotalAmount", `${totalAmount}`)
    // formdata.append("Items[0][Category]", `${Category}`)
    // formdata.append(ij, j)

    // const requestOptions = dataAppender([
    //   { token: userDetails.token },
    //   { organization_id: ORGANIZATION_ID },
    //   { channel_id: CHANNEL_ID },
    //   { LoyaltyId: userDetails.details.LoyaltyId },
    //   { Lang: "en" },
    //   //Amount:5000
    //   { "Coupons[0]": `${code}` },
    //   { `${Item}`:PLU[i] },
    //   { TotalAmount: `${AmountItem}` },
    //   { "Items[0][Category]": `${Category}` }
    // ])

    console.log("==== ==== ===== ####### ####### #######", new_array)

    console.log("requestOptions for PROMO", formdata)

    const responce = yield call(() => {
      return fetch(APIS.PROMO_CODE, {
        method: "POST",
        body: formdata,
      })
        .then(
          response => response.json(),
          // console.log("REQUEST OPTION", requestOptions, responce)
        )
        .catch(error => {
          console.log("in catch error..", error)
        })
    })
    if (
      (responce.message === "success" && responce.data.PromoItems.length > 0) ||
      responce.data.PromoCheck.length > 0
    ) {
      if (
        responce.data.PromoCheck.map(e => e.DiscountType == "amount") &&
        handleSubTotal < Number(responce.data.PromoCheck.map(e => e.DiscountValue))
      ) {
        AlertHelper.show("error", "Error", "Discount value cannot be greater than total amount")
      } else {
        store.dispatch(
          PromoText({
            data:
              responce.data.PromoItems.length > 0
                ? responce.data.PromoItems
                : responce.data.PromoCheck,
            code: code,
            Amount: totalAmount,
            Data: responce.data,
          }),
        )
        // yield put({ type: PROMO_CODE_SUCCESS })
        AlertHelper.show("success", "Success", "Promo Code Succesfully Applied")
      }
    } else if (responce.data.PromoItems.length <= 0 || responce.data.PromoCheck.length <= 0) {
      AlertHelper.show("error", "Error", "Promo Code Invalid")
      store.dispatch(PromoText({ code: "" }))
    }

    console.log("response for PROMO>>>>>><><><><><><><>.", responce)
  } catch (error) {
    console.log("errrrr", error, error.response)
  }
}

export function* sendPromoWatcher() {
  yield takeLatest(PROMO_CODE, sendPromoCodeWorker)
}

export function* sendAmountWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { SenderMobile, ReceiverMobile, Amount } = action.payload

  try {
    const requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("Lang", "en")
    requestOptions.append("Amount", Amount)
    requestOptions.append("SenderMobile", SenderMobile)
    requestOptions.append("ReceiverMobile", ReceiverMobile)

    // const requestOptions = dataAppender([
    //   { LoyaltyId: userDetails.details.LoyaltyId },
    //   // { token: userDetails.token },
    //   { Lang: "en" },
    //   { Amount },
    //   { SenderMobile },
    //   { ReceiverMobile },
    // ])

    console.log("requestOptions for amount", requestOptions)

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return (
        fetch(APIS.LOYALITY_SEND_AMOUNT, {
          method: "POST",
          headers: {
            Authorization: `${token}`,
          },
          body: requestOptions,
        })
          .then(response => {
            return response.json()
          })
          .then(responseData => {
            console.log(responseData)
            return responseData
          })
          // .then(data => {this.setState({"questions" : data});})

          .catch(err => {
            console.log("fetch error" + err)
          })
      )
    })
    // const responce = yield call(async () => {
    //   return fetch(APIS.LOYALITY_SEND_AMOUNT, await requestOptions)
    //     .then(response => response.json())
    //     .catch(error => {
    //       console.log("in catch error..", error)
    //     })
    // })

    console.log("response>>>>>>.", responce)

    if (responce.status === 200) {
      // store.dispatch(LoyalityDetail())
      yield put({ type: SEND_AMOUNT_SUCCESS })
      AlertHelper.show("success", "Success", "Redeembale amount successfully send")
    } else if (responce.status === false) {
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
      yield put({ type: SEND_AMOUNT_ERROR })
    } else {
      AlertHelper.show("error", "Error", get(responce, "error", "Server error"))
      yield put({ type: SEND_AMOUNT_ERROR })
    }
  } catch (error) {
    console.log("errrrr", error, error.response)
  }
}

export function* sendAmountWatcher() {
  yield takeLatest(SEND_AMOUNT_REQUEST, sendAmountWorker)
}

export function* sendVoucherWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { SenderMobile, ReceiverMobile, ReceiverName, VoucherCode, VoucherValue } = action.payload

  try {
    // const requestOptions = dataAppender([
    //   { LoyaltyId: userDetails.details.LoyaltyId },
    //   { token: userDetails.token },
    //   { Lang: "en" },
    //   { SenderMobile },
    //   { ReceiverMobile },
    //   { ReceiverName },
    //   { VoucherCode },
    //   { VoucherValue },
    // ])
    const requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("Lang", "en")
    requestOptions.append("SenderMobile", SenderMobile)
    requestOptions.append("ReceiverMobile", ReceiverMobile)
    requestOptions.append("ReceiverName", ReceiverName)
    requestOptions.append("VoucherCode", VoucherCode)
    requestOptions.append("VoucherValue", VoucherValue)

    console.log("requestOptions for LOYALITY_SEND_VOUCHER", requestOptions)

    /* work pending to get the otp message here*/
    const responce = yield call(
      async () => {
        return fetch(APIS.LOYALITY_SEND_VOUCHER, {
          method: "POST",
          headers: {
            Authorization: `${token}`,
          },
          body: requestOptions,
        }).then(response => response.json())
      } /*axios.post, APIS.SIGNUP_POST, requestOptions*/,
    )

    console.log("response>>>>>>.", responce)

    if (responce.status === true) {
      store.dispatch(LoyalityDetail())
      yield put({ type: SEND_VOUCHER_SUCCESS })
    } else if (responce.status === false) {
      yield put({ type: SEND_VOUCHER_ERROR })
      AlertHelper.show("error", "Error", get(responce.data.Msg, "message", "Server error"))
    } else {
      yield put({ type: SEND_VOUCHER_ERROR })
      AlertHelper.show("error", "Error", get(responce, "error", "Server error"))
    }
  } catch (error) {}
}

export function* sendVoucherWatcher() {
  yield takeLatest(SEND_VOUCHER_REQUEST, sendVoucherWorker)
}

export function* confirmSharedWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  const { OperationId, OperationType, Status } = action.payload

  try {
    const requestOptions = dataAppender([
      { LoyaltyId: userDetails.details.LoyaltyId },
      { token: userDetails.token },
      { Lang: "en" },
      { OperationId },
      { OperationType },
      { Status },
    ])

    console.log(
      "requestOptions for confirmSharedWatcher",
      requestOptions.then(abc => console.log("abc>>>.", abc)),
    )

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.LOYALITY_CONFIRM_SHARED, await requestOptions).then(response =>
        response.json(),
      )
    })

    console.log("response>>>>>>.", responce)

    if (responce.status === true) {
      store.dispatch(LoyalityDetail())
      store.dispatch(getNotifications())
    } else {
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    }
  } catch (error) {}
}

export function* confirmSharedWatcher() {
  yield takeLatest(CONFIRM_SHARED_REQUEST, confirmSharedWorker)
}

// ----SCAN QR------

export function* scanBillWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { code } = action.payload

  try {
    const requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)

    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    // requestOptions.append(
    //   "QRCode",
    //   "0000000000000000000000000000000000000000A8|FDB9C|9798=7B=9Ee7GfCEf77|9798=7B=9Ee7GfCEfBG",
    // )
    requestOptions.append("Lat", 33.8938)
    requestOptions.append("Lng", 35.5018)

    requestOptions.append("QRCode", code)

    // console.log(
    //   "requestOptions for confirmSharedWatcher",
    //   requestOptions.then(abc => console.log("abc>>>.", abc)),
    // )

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return (
        fetch(APIS.SCAN_BILL, {
          method: "POST",
          headers: {
            Authorization: `${token}`,
          },
          body: requestOptions,
        })
          .then(response => {
            return response.json()
          })
          .then(responseData => {
            console.log(responseData)
            return responseData
          })
          // .then(data => {this.setState({"questions" : data});})

          .catch(err => {
            console.log("fetch error" + err)
          })
      )
    })

    console.log('responce of scan', responce)

    // const responce = {
    //   status:true,
    //   data: {
    //     GatewayToken: [
    //       {
    //         Brand: "VISA",
    //         Card: "444000xxxxxx0010",
    //         CreateDate: "2021-05-18 09:49:05",
    //         Currency: "LBP",
    //         Expiry: "0634",
    //         Id: "11255",
    //         LoyaltyId: "241895",
    //         Status: "VALID",
    //         Token: "9918628647553163",
    //         isDefault: "0",
    //       }
    //     ],
    //     MinimumOnlinePayment: "5000",
    //     OrderId: 5629943,
    //     PaymentId: 5826065,
    //     PaymentStatus: "open",
    //     ReceiptAmount: 91750,
    //     StarsCollection: 91.75,
    //     PaymentMethods: [
    //       {
    //         Currencies: [
    //           {
    //             Currency: "LBP",
    //             Id: "38",
    //             Rate: "0.9999999999",
    //           }
    //         ],
    //         HeaderId: null,
    //         HeaderLabel: null,
    //         InsertOpenItem: "1",
    //         InsertSqPayment: "1",
    //         Label: "Online Payment",
    //         Name: "credit",
    //         OnlineType: "mastercard",
    //         OpenItemName: null,
    //         OpenItemPlu: "6970",
    //         POSCode: "255",
    //         POSSName: "Online Payment",
    //         PaymentId: "230",
    //         Promo: "0",
    //         isDefault: "0",
    //       },
    //       {
    //         Currencies: [],
    //         HeaderId: null,
    //         HeaderLabel: null,
    //         InsertOpenItem: "1",
    //         InsertSqPayment: "0",
    //         Label: "Cash",
    //         Name: "cash",
    //         OnlineType: null,
    //         OpenItemName: null,
    //         OpenItemPlu: "6970",
    //         POSCode: "250",
    //         POSSName: "Cash",
    //         PaymentId: "227",
    //         Promo: "0",
    //         isDefault: "1",
    //       },
    //       {
    //         Currencies: [],
    //         HeaderId: null,
    //         HeaderLabel: null,
    //         InsertOpenItem: "1",
    //         InsertSqPayment: "1",
    //         Label: "Credit card on delivery",
    //         Name: "cash",
    //         OnlineType: "",
    //         OpenItemName: null,
    //         OpenItemPlu: "6970",
    //         POSCode: "213",
    //         POSSName: "Credit card on delivery",
    //         PaymentId: "233",
    //         Promo: "0",
    //         isDefault: "0",
    //       },
    //       {
    //         Currencies: [],
    //         HeaderId: "3",
    //         HeaderLabel: "FROM Wallet",
    //         InsertOpenItem: "1",
    //         InsertSqPayment: "1",
    //         Label: "Redeemable Amount",
    //         Name: "wallet",
    //         OnlineType: "",
    //         OpenItemName: null,
    //         OpenItemPlu: "6970",
    //         POSCode: "2133",
    //         POSSName: "wallet",
    //         PaymentId: "239",
    //         Promo: "0",
    //         isDefault: "0",
    //       },
    //       {
    //         Currencies: [],
    //         HeaderId: "3",
    //         HeaderLabel: "FROM Wallet",
    //         InsertOpenItem: "1",
    //         InsertSqPayment: "1",
    //         Label: "Voucher",
    //         Name: "voucher",
    //         OnlineType: "",
    //         OpenItemName: null,
    //         OpenItemPlu: "6970",
    //         POSCode: "2132",
    //         POSSName: "Voucher",
    //         PaymentId: "236",
    //         Promo: "0",
    //         isDefault: "0"
    //       },
      
    //     ]
    //   }
      
    // }


    if (responce.status) {
      yield put({ type: SCAN_QR_SUCCESS, payload: responce.data })
      RootNavigation.navigate("ConfirmationDineIn", { params: "" })
    } else if (responce.status === "no") {
      yield put({ type: SCAN_QR_ERROR, payload: responce })
      AlertHelper.show("error", "Error", get(responce, "error", "Server error"))
    } else {
      yield put({ type: SCAN_QR_ERROR,  payload: responce  })
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    }
    console.log("sacnbill response>>>>>>.", responce)
  } catch (error) {
    console.log("ERROR", error)
  }
}

export function* scanBillWatcher() {
  yield takeLatest(SCAN_QR_REQUEST, scanBillWorker)
}

// ---- DINEIN PAYMENT ------

export function* dinePaymentWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  const { OrderId, paymentArr, totalAmount } = action.payload

  try {
    const requestOptions = yield dataAppender([
      { LoyaltyId: userDetails.details.LoyaltyId },
      { token: userDetails.token },
      { OrderId },
    ])

    const paymentParts = [
      "Settlement",
      "Currency",
      "Category",
      "PaymentTypeId",
      "SaveCard",
      "CardToken",
      "ConfirmationCode",
    ]

    console.log("requestOptions for dine in ", requestOptions)

    let formdata = yield orderItemsAppender(
      requestOptions.body,
      [...paymentArr],
      "paymentParts",
      paymentParts,
    )

    console.log("requestOptions for dineinpayment", formdata)

    if (!paymentArr.length) {
      alert("Please select payments")
      yield put({ type: DINEIN_PAYEMNT_ERROR, payload: false })
      return null
    } else if (paymentArr.length) {
      let inputAmount = paymentArr.reduce((acc, item) => acc + Number(item.Settlement), 0)
      if (inputAmount < totalAmount) {
        alert("Selected amount is less than totalamount")
        yield put({ type: DINEIN_PAYEMNT_ERROR, payload: false })
        return null
      }
    }

    const finalRequestData = {
      method: "POST",
      body: formdata,
      redirect: "follow",
    }

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.DINEIN_PAYMENT, finalRequestData).then(response => response.json())
    })

    console.log("sacnbill response>>>>>>.", responce)

    if (responce.status === 200) {
      RootNavigation.navigate("Home")
      AlertHelper.show("success", "Success", get(responce, "message", "Success"))
      yield put({ type: DINEIN_PAYEMNT_SUCCESS, payload: responce.data })
    } else if (responce.status === "no") {
      AlertHelper.show("error", "Error", get(responce, "error", "Server error"))
    } else {
      yield put({ type: DINEIN_PAYEMNT_ERROR })
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    }
  } catch (error) {}
}

export function* dinePaymentWatcher() {
  yield takeLatest(DINEIN_PAYEMNT_REQUEST, dinePaymentWorker)
}

// ---- SPREAD WORD ------

export function* spreadWordWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { FriendMobile } = action.payload

  try {
    // const requestOptions = yield dataAppender([
    //   { LoyaltyId: userDetails.details.LoyaltyId },
    //   { token: userDetails.token },
    //   { Lang: "en" },
    //   { FriendMobile },
    // ])
    const requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("Lang", "en")
    requestOptions.append("FriendMobile", FriendMobile)

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.SPREAD_WORD, {
        method: "POST",
        headers: {
          Authorization: `${token}`,
        },
        body: requestOptions,
      }).then(response => response.json())
    })

    console.log("spreadWord response>>>>>>.", responce)

    if (responce.status === true) {
      shareAppLink(responce.data.url, responce.data.Txt)
      yield put({ type: SPREAD_WORD_SUCCESS, payload: responce })
    } else if (responce.status === "no") {
      AlertHelper.show("error", "Error", get(responce, "error", "Server error"))
    } else {
      yield put({ type: SPREAD_WORD_ERROR })
      yield put({ type: SPREAD_WORD_ERROR, payload: responce })
      // AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    }
  } catch (error) {
    console.log("ERROR RESPONSE  ==== === ===", error)
  }
}

export function* spreadWordWatcher() {
  yield takeLatest(SPREAD_WORD_REQUEST, spreadWordWorker)
}

// ------ FB LOGIN --------

export function* fbLoginWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { FaceBookId, FirstName, LastName, Email } = action.payload

  try {
    const requestOptions = yield dataAppender([
      { LoyaltyId: userDetails.details.LoyaltyId },
      { token: userDetails.token },
      { Lang: "en" },
      { FaceBookId },
      { FirstName },
      { LastName },
      { Email },
    ])
    const requestOptions1 = new FormData()
    requestOptions1.append("OrgId", ORGANIZATION_ID)
    requestOptions1.append("ChannelId", CHANNEL_ID)
    requestOptions1.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions1.append("FaceBookId", FaceBookId)
    requestOptions1.append("FaceBookFirstName", FirstName)
    requestOptions1.append("FaceBookLastName", LastName)
    requestOptions1.append("FaceBookEmail", Email)
    const responce = yield call(async () => {
      return fetch(APIS.FB_LOGIN, {
        method: "POST",
        headers: {
          Authorization: `${token}`,
        },

        body: requestOptions1,
      }).then(response => response.json())
    })

    console.log("fblogin response>>>>>>.", responce)

    if (responce.status === true) {
      
      // Set Key to identify if already logged in.
      AsyncStorage.setItem("isFBLoggedIn", 'true')

      AlertHelper.show("success", "Success", get(responce, "message", "Login Succesfully"))
      yield put({ type: FB_LOGIN_SUCCESS, payload: responce.data })
    } else if (responce.status === false) {

      if(responce?.message == 'Already Connected') AsyncStorage.setItem("isFBLoggedIn", 'true')

      yield put({ type: FB_LOGIN_ERROR })
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    } else {
      yield put({ type: FB_LOGIN_ERROR })
      AlertHelper.show("error", "Error", get(responce, "message", "Server error"))
    }
  } catch (error) {}
}

export function* fbLoginWatcher() {
  yield takeLatest(FB_LOGIN_REQUEST, fbLoginWorker)
}

export function* getLoyalityCornerWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  try {
    const response = yield call(async () => {
      return fetch(`${APIS.LOYALTY_CORNER}LoyaltyId=${userDetails.details.LoyaltyId}&Lang=en`, {
        method: "GET",
        headers: {
          Authorization: `${token}`,
        },
      })
        .then(response => {
          return response.json()
        })
        .then(responseData => {
          console.log(responseData)
          return responseData
        })
        .catch(err => {
          console.log("fetch error" + err)
        })
    })

    if (response.message === "success") {
      yield put({ type: LOYALTY_CORNER_SUCCESS, payload: response.data })
    } else {
      yield put({ type: LOYALTY_CORNER_ERROR, payload: "api error" })
    }
  } catch (error) {
    console.log("loyality corner Error ", error)
    yield put({ type: LOYALTY_CORNER_ERROR, payload: "app error" })
  }
}

export function* getLoyalityCornerWatcher() {
  yield takeLatest(LOYALTY_CORNER_REQUEST, getLoyalityCornerWorker)
}

export function* getBoostStarsWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  try {
    const response = yield call(async () => {
      return fetch(`${APIS.BOOST_STARTS}LoyaltyId=${userDetails.details.LoyaltyId}`, {
        method: "GET",
        headers: {
          Authorization: `${token}`,
        },
      })
        .then(response => {
          return response.json()
        })
        .then(responseData => {
          console.log(responseData)
          return responseData
        })
        .catch(err => {
          console.log("fetch error" + err)
        })
    })

    if (response.message === "success") {
      yield put({ type: BOOST_STARS_SUCCESS, payload: response.data })
    } else {
      yield put({ type: BOOST_STARS_ERROR, payload: "api error" })
    }
  } catch (error) {
    console.log("loyality corner Error ", error)
    yield put({ type: BOOST_STARS_ERROR, payload: "app error" })
  }
}

export function* getBoostStarsWatcher() {
  yield takeLatest(BOOST_STARS_REQUEST, getBoostStarsWorker)
}

export function* getSpinWheelWorker() {
  // store.dispatch(LoyalityDetail())
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  try {
    const response = yield call(async () => {
      return fetch(
        `${APIS.SPIN_WHEEL}Lat=${33.8938}&Lng=${35.5018}&LoyaltyId=${
          userDetails.details.LoyaltyId
        }`,
        {
          method: "GET",
          headers: {
            Authorization: `${token}`,
          },
        },
      )
        .then(response => {
          return response.json()
        })
        .then(responseData => {
          console.log(responseData)
          return responseData
        })
        .catch(err => {
          console.log("fetch error" + err)
        })
    })

    if (response.message === "success") {
      yield put({ type: SPIN_WHEEL_SUCCESS, payload: response.data })
    } else {
      yield put({ type: SPIN_WHEEL_ERROR, payload: "api error" })
    }
  } catch (error) {
    console.log("loyality corner Error ", error)
    yield put({ type: SPIN_WHEEL_ERROR, payload: "app error" })
  }
}

export function* getSpinWheelWatcher() {
  yield takeLatest(SPIN_WHEEL_REQUEST, getSpinWheelWorker)
}

export function* getSpinWheelWinnerWorker() {
  // store.dispatch(LoyalityDetail())
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  try {
    const requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("WheelId", 5)

    const response = yield call(async () => {
      return fetch(`${APIS.SPIN_WHEEL_WINNER}`, {
        method: "POST",
        headers: {
          Authorization: `${token}`,
        },
        body: requestOptions,
      })
        .then(response => {
          return response.json()
        })
        .then(responseData => {
          console.log(responseData)
          return responseData
        })
        .catch(err => {
          console.log("fetch error" + err)
        })
    })

    if (response.message === "success") {
      yield put({ type: SPIN_WHEEL_WINNER_SUCCESS, payload: response.data })
    } else {
      yield put({ type: SPIN_WHEEL_WINNER_ERROR, payload: "api error" })
    }
  } catch (error) {
    console.log("loyality corner Error ", error)
    yield put({ type: SPIN_WHEEL_WINNER_ERROR, payload: "app error" })
  }
}
export function* getSpinWheelWinnerWatcher() {
  yield takeLatest(SPIN_WHEEL_WINNER_REQUEST, getSpinWheelWinnerWorker)
}

export function* dineInPaymentWorker(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const token = yield call(getScanToken)

  const { OrderId, paymentArr, totalAmount, paymentObj, paymentId } = action.payload

  try {
    let requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("PaymentId", paymentId)
    requestOptions.append("OrderId", OrderId)
    requestOptions.append("paymentParts[0][Settlement]", paymentObj[0]?.Settlement)
    requestOptions.append("paymentParts[0][Currency]", paymentObj[0]?.Currency)
    requestOptions.append("paymentParts[0][Category]", paymentObj[0]?.Category)
    requestOptions.append("paymentParts[0][PaymentTypeId]", paymentObj[0]?.PaymentTypeId)
    if (paymentObj[1]?.Settlement) {
      requestOptions.append("paymentParts[1][Settlement]", paymentObj[1]?.Settlement)
      requestOptions.append("paymentParts[1][Currency]", paymentObj[1]?.Currency)
      requestOptions.append("paymentParts[1][Category]", paymentObj[1]?.Category)
      requestOptions.append("paymentParts[1][PaymentTypeId]", paymentObj[1]?.PaymentTypeId)
    }
    const finalRequestData = {
      method: "POST",
      headers: {
        Authorization: `${token}`,
      },
      body: requestOptions,
      redirect: "follow",
    }

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.DINE_IN_PAYMENT, finalRequestData).then(response => response.json())
    })

    console.log("scanbill response  Davinder >>>>>>.", responce)
    if (responce.status == true || responce.status == 'pending') {
      yield put({ type: DINE_IN_PAYMENT_SUCCESS, payload: responce })
    } else {
      yield put({ type: DINE_IN_PAYMENT_ERROR, payload: responce })
    }
  } catch (error) {}
}

export function* dineInPymentWatcher() {
  yield takeLatest(DINE_IN_PAYMENT_REQUEST, dineInPaymentWorker)
}

export function* sendMoneyWorker(action) {
  const token = yield call(getScanToken)
  const { ReceiverMobile, Amount, SenderMobile } = action.payload
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    let requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("Lang", "en")
    requestOptions.append("SenderMobile", SenderMobile)
    requestOptions.append("ReceiverMobile", parseInt(ReceiverMobile))
    requestOptions.append("Amount", parseInt(Amount))

    const finalRequestData = {
      method: "POST",
      headers: {
        Authorization: `${token}`,
      },
      body: requestOptions,
      redirect: "follow",
    }

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.SEND_MONEY, finalRequestData).then(response => response.json())
    })

    console.log("sacnbill response>>>>>>.", responce)
    if (responce.status == true || responce.status == 200) {
      yield put({ type: SEND_MONEY_SUCCESS, payload: responce })
    } else {
      yield put({ type: SEND_MONEY_ERROR, payload: responce })
    }
  } catch (error) {}
}

export function* sendMoneyWatcher() {
  yield takeLatest(SEND_MONEY, sendMoneyWorker)
}

export function* voucherListWorker(action) {
  const token = yield call(getScanToken)
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    const responce = yield call(async () => {
      return fetch(APIS.GET_VOUCHER_LIST + `LoyaltyId=${userDetails.details.LoyaltyId}&Lang=en`, {
        headers: {
          authorization: `${token}`,
        },
      }).then(response => response.json())
    })

    console.log("Voucher list", responce)
    if (responce.status == true) {
      yield put({ type: VOUCHER_LIST_SUCCESS, payload: responce })
    } else {
      yield put({ type: VOUCHER_LIST_ERROR, payload: false })
    }
  } catch (error) {}
}

export function* voucherListWatcher() {
  yield takeLatest(VOUCHER_LIST, voucherListWorker)
}

export function* shareVoucherWorker(action) {
  const token = yield call(getScanToken)
  const { ReceiverMobile, VoucherValue, SenderMobile, ReceiverName, VoucherCode } = action.payload
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    let requestOptions = new FormData()
    requestOptions.append("OrgId", ORGANIZATION_ID)
    requestOptions.append("ChannelId", CHANNEL_ID)
    requestOptions.append("LoyaltyId", userDetails.details.LoyaltyId)
    requestOptions.append("Lang", "en")
    requestOptions.append("ReceiverName", ReceiverName)
    requestOptions.append("SenderMobile", SenderMobile)
    requestOptions.append("ReceiverMobile", parseInt(ReceiverMobile))
    requestOptions.append("VoucherCode", VoucherCode)
    requestOptions.append("VoucherValue", VoucherValue)

    const finalRequestData = {
      method: "POST",
      headers: {
        Authorization: `${token}`,
      },
      body: requestOptions,
      redirect: "follow",
    }

    /* work pending to get the otp message here*/
    const responce = yield call(async () => {
      return fetch(APIS.SHARE_VOUCHER, finalRequestData).then(response => response.json())
    })

    console.log("sacnbill response>>>>>>.", responce)
    if (responce.status == true) {
      yield put({ type: SHARE_VOUCHER_SUCCESS, payload: responce })
    } else {
      yield put({ type: SHARE_VOUCHER_ERROR, payload: responce })
    }
  } catch (error) {}
}

export function* shareVoucherWatcher() {
  yield takeLatest(SHARE_VOUCHER, shareVoucherWorker)
}
