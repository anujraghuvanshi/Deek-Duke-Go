import React, { useState, useMemo, useEffect } from "react"
import {
  View,
  ViewStyle,
  Image,
  StyleSheet,
  Platform,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import BottomButton from "../../components/button/BottomButton"
import getIcon from "../../components/utils/getIcon"
import DetailComp from "./DetailComp"
import { Picker } from "@react-native-picker/picker"
import {
  sendOrder,
  emptyCart,
  resetDineInOrderPlace,
  deleteCard,
  dineInPyment,
} from "../../redux/actions"
import RNPickerSelect from "react-native-picker-select"
import { hasNotch } from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"
import PriceFormat from "../../components/text/PriceFormat"
import PaymentModeRadio from "../../components/radio/PaymentModeRadio"
import Loading from "../../components/loading/Loading"
import moment from "moment"
import { fonts } from "../../theme/fonts"
import _ from "lodash"
import SavedCardsModal from "../../components/SavedCardsModal"
import get from "lodash.get"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { parse } from "@babel/core"
import SuccessModal from "../../components/successModal/SuccessModal.js"
import formatMoney from "../../utils/moneyFormat"

export interface ConfirmationProps extends NavigationInjectedProps<{}> {}

export const ConfirmationDineIn: React.FunctionComponent<ConfirmationProps> = props => {
  const cartItems = useSelector(state => state.cart.cartItems)
  const deliveryCharge = useSelector(state => state.settings.ExtraCharge.DeliveryCharge)
  const deliveryScreenDataSteps = useSelector(state => state.settings.deliveryScreenDataSteps)
  const paymentMethods = useSelector(state => state.loyality.scanData?.PaymentMethods)
  const scanData = useSelector(state => state.loyality.scanData)
  const opnScanBilMdl = useSelector(state => state.loyality.opnScanBilMdl)

  const openPaymentMdl = useSelector(state => state.loyality.openPaymentMdl)

  const minimumOnlinePayment = useSelector(state => state.settings.minimumOnlinePayment)
  const specialSetInstruction = useSelector(state => state.settings.selectedInstruction)
  const GatewayToken = useSelector(state => state.settings.GatewayToken)
  const [changes, setChanges] = useState([])
  const orderDetails = useSelector(state => state.cart.orderDetails)
  const dineInOrderData = useSelector(state => state.loyality.dineInOrderData)

  const dineInOrderPlaced = useSelector(state => state.loyality.dineInOrderPlaced)
  const loyalityDetail = useSelector(state => state.loyality.loyalityDetail)
  const loyaltyCornerDets = useSelector(state => state.loyality.loyaltyCornerDets)
  const [selectedPayment, setselectedPayment] = useState(0)
  const isLoading = useSelector(state => state.orders.isOrderLoading)
  const isPaymentLoading = useSelector(state => state.loyality.isPaymentLoading)
  const [needChanges, setneedChanges] = useState<string>()
  const dispatch = useDispatch()
  const [selectedAddress, setselectedAddress] = useState(orderDetails.selectedAddress)
  const [subTotal, setSubToTal] = useState(0)
  const [onlineCurrency, setOnlineCurrency] = useState<string>("")
  const [paymentObj, setPaymentObj] = useState({})
  const [isSavedCardVisible, setSavedCardVisible] = useState(false)
  const [selectedCard, setSelectedCard] = useState({})
  const [saveCard, setSaveCard] = useState(false)
  // Another Update
  const [mutiPayment, setMultiPayment] = useState([])
  const [redeemAmount, setRedemAmount] = useState("")
  const [multiSelectVoucher, setMultiVocher] = useState([])
  const [cashAmount, setCashAmount] = useState<string>()
  const [pending, setPending] = useState("")
  const allData = useSelector(state => state.loyality.promoText)
  const PromoData = useSelector(state => state.loyality.promoText.Data)

  const [promoItem, setPromoItem] = useState("")
  // const [promo, setPromo] = useState([])
  //   const paymentMethods = {
  //     OrderId: "5151398",
  //     PaymentId: "5347640",
  //     PaymentStatus: "open",
  //     ReceiptAmount: 440750,
  //     StarsCollection: 0,
  //     MinimumOnlinePayment: "5000",

  //     GatewayToken: [],
  //   }

  console.log("PAYMENT MAETHODS >>>>>", paymentMethods)
  let DeliveryCharge = deliveryCharge || 0
  console.log("ORDER DERTAIL", orderDetails, "CARTITEMS")
  console.log("PROPS", props.route.params)

  /**
   * Set Pending amount when Redeemable amount is changed.
   */
  useEffect(() => {
    if(redeemAmount)
      setPending(parseFloat(totalAmount) - parseFloat(redeemAmount))
    else 
      setPending(parseFloat(totalAmount))
  }, [redeemAmount])

  useEffect(() => {
    // singlePayment()
    let selectedIndex = paymentMethods.findIndex(e => e.isDefault === "1")
    setselectedPayment(selectedIndex)
    handlePayment(selectedIndex)
    // console.log("RERENDER >>>>>>>>>>>>>>>>>>>>>>>", selectedIndex)
    let defaultPayArr = paymentMethods?.filter(e => e.isDefault === "1")
    setMultiPayment(defaultPayArr)
    // if (paymentMethods[4].Label === "Cash") {
    console.log("PAYMENT METHODS >>>>>>>>>>>>>>>>>>>>>>>", defaultPayArr)
    //   checkBeforeOrder()
    // }
  }, [])

  useMemo(() => {
    let tmpVals = Platform.OS == "android" ? [{ label: "No change", value: "" }] : []

    Object.keys(
      (deliveryScreenDataSteps &&
        deliveryScreenDataSteps.length &&
        deliveryScreenDataSteps[3] &&
        deliveryScreenDataSteps[3].Children &&
        deliveryScreenDataSteps[3].Children) ||
        [],
    ).map(function(key, index) {
      tmpVals.push({
        label: `${deliveryScreenDataSteps[3].Children[key].Title}`,
        value: deliveryScreenDataSteps[3].Children[key],
      })
    })
    setChanges(tmpVals)
  }, [deliveryScreenDataSteps])

  const formatDate = currentDate => {
    let finalDate = `${moment(currentDate).format("dddd")} ${moment(currentDate).format(
      "L",
    )} at ${moment(currentDate).format("h:mm A")}`

    return finalDate
  }

  useMemo(() => {
    if (dineInOrderPlaced) {
      dispatch(resetDineInOrderPlace())
      console.log('DEV - dineInOrderData', dineInOrderData)
      props.navigation.navigate("ThankYou", { DeliveryTime: dineInOrderData, orderFor: 'dineIn' })
    }
  }, [dineInOrderPlaced])

  useEffect(() => {
    let DiscountType =
      typeof allData.data !== "undefined" && allData.data.length > 0
        ? allData.data.map(e => e.DiscountType)
        : ""
    let DiscountValue =
      typeof allData.data !== "undefined" && allData.data.length > 0
        ? allData.data.map(e => e.DiscountValue)
        : ""
    let Reason =
      typeof allData.data !== "undefined" && allData.data.length > 0
        ? allData.data.map(e => e.Reason)
        : ""
    let PluCHeck =
      typeof allData.data !== "undefined" && allData.data.length > 0
        ? allData.data.map(e => e.PLU)
        : ""
    let Discount = props.route.params !== undefined ? props.route.params.discount : ""

    let totalPrice = _.sumBy(cartItems, x => {
      let addOnItem = _.sumBy(x.item.addOnItems, y => y.item.Price * y.qty)
      return x.qty * (Number(x.item.Price) + addOnItem)
    })
    // let price
    console.log("DISCOUNT ======= ======= =========", Discount, totalPrice, subTotal)

    // if (Reason) {
    //   cartItems.map((val, index) => {
    //     console.log("val??????????????????", val, val.item.PLU)
    //     let qty = val.qty
    //     let Price = val.item.Price * qty
    //     let DiscountPrice = Number(DiscountValue / 100) * Price
    //     if (val.item.PLU == PluCHeck) {
    //       price = DiscountPrice
    //       // setPromoItem(DiscountPrice)
    //       console.log("DISCOUNT PRICE === ==== === ", DiscountPrice)
    //     }
    //   })
    // }
    // else if (Reason.length > 1) {
    //   price = Discount
    // }
    // let DiscountedAmount = DiscountType == "amount" ? Number(DiscountValue) : Reason ? price : Number(DiscountValue / 100) * totalPrice
    // console.log("PROMO ITEM<><><><><<> ==== ==== =====", price)
    if (DiscountType == "amount") {
      setSubToTal(totalPrice - Discount)
    } else {
      setSubToTal(Discount)
    }
  }, [cartItems])

  const handlePayment = index => {
    let obj = paymentMethods.find((e, i) => index == i)
    setPaymentObj(obj)
  }

  const onOrderConfirm = () => {
    let tempArr = [],
      isWallet,
      paymentMethodArr = JSON.parse(JSON.stringify(paymentMethods))
    isWallet = Array.from(mutiPayment).findIndex(e => e.HeaderLabel === "FROM Wallet")

    if (isWallet > -1) {
      if (redeemAmount || multiSelectVoucher.length) {
        if (multiSelectVoucher.length) {
          let findItem = paymentMethodArr.find(e => e.Label === "Voucher")
          // console.log("findItem>>", findItem)

          multiSelectVoucher.map(e => {
            let obj = {
              Settlement: Number(e.Value),
              Currency: "LBP",
              Category: "voucher",
              PaymentTypeId: findItem.POSCode || 2132,
              ConfirmationCode: e.Coupon,
              VoucherId: e.Id,
            }
            // console.log("obj>>>", obj)
            tempArr.push(obj)
          })
        }

        if (redeemAmount) {
          let redeemIndex = paymentMethodArr.find(e => e.Name === "wallet")
          // console.log("redeemIndex", redeemIndex)

          let obj = {
            Settlement: Number(redeemAmount),
            Currency: "LBP",
            Category: "wallet",
            PaymentTypeId: redeemIndex.POSCode || 2133,
          }
          tempArr.push(obj)
        }
      } else {
        // alert("Please select data from wallet")
      }
      // console.log("tempARrr after", tempArr)
    }

    let checkValue = Array.from(mutiPayment).filter(
      e => e.Label === "Online Payment" || e.Label === "Cash",
    )

    if (checkValue.length) {
      checkValue.forEach(element => {
        let finalObj = {}
        if (checkValue.length === 2) {
          console.log("CHECK VALUE LENGTH<><><><><><>", checkValue)
          if (element.Name === "credit") {
            console.log(
              "CURRENCY CREDIT",
              get(element, "Label") == "Online Payment",
              onlineCurrency,
            )
            finalObj = {
              Settlement: totalAmount - Number(cashAmount),
              Currency: get(selectedCard, "Currency")
                ? get(selectedCard, "Currency")
                : get(element, "Label") == "Online Payment"
                ? onlineCurrency || "LBP"
                : "LBP",
              Category: element.Name,
              PaymentTypeId: element.POSCode || "224",
              SaveCard: saveCard ? "1" : "0",
              CardToken: get(selectedCard, "Token", ""),
            }
          }

          if (element.Name === "cash") {
            finalObj = {
              Settlement: Number(cashAmount),
              Currency: "LBP",
              Category: element.Name,
              PaymentTypeId: element.POSCode || "224",
              SaveCard: "0",
              CardToken: "",
            }
          }
        } else {
          console.log("ELSE CONDITION<><><><>", selectedCard)

          finalObj = {
            Settlement: !tempArr.length ? totalAmount : calculateAmount(tempArr),
            Currency: get(selectedCard, "Currency")
              ? get(selectedCard, "Currency")
              : get(element, "Label") == "Online Payment"
              ? onlineCurrency || "LBP"
              : "LBP",
            Category: element.Name,
            PaymentTypeId: element.POSCode || "224",
            SaveCard: saveCard ? "1" : "0",
            CardToken: get(selectedCard, "Token", ""),
          }
        }
        tempArr.push(finalObj)
      })
    }

    let cconDelivery = Array.from(mutiPayment).filter(e => e.Label === "Credit card on delivery")
    if (cconDelivery.length) {
      console.log("CREDIT CARD ON DELIVERY<><><><>", selectedCard)

      let ccObj = {
        Settlement: !tempArr.length ? totalAmount : totalAmount - calculateSelectedPrice(tempArr),
        Currency: "LBP",
        Category: cconDelivery[0].Name,
        PaymentTypeId: cconDelivery[0].POSCode || "224",
        SaveCard: saveCard ? "1" : "0",
        CardToken: get(selectedCard, "Token", ""),
      }

      tempArr.push(ccObj)
    }

    console.log("at the end tempArr", tempArr)

    let checkAmount = calculateSelectedPrice(tempArr)

    // console.log("checkAmount", checkAmount)

    if (checkAmount > totalAmount) {
      alert("Your amount is more than totalamount")
    } else {
      dispatch(
        dineInPyment({
          OrderId: scanData?.OrderId,
          paymentArr: tempArr,
          totalAmount,
          paymentId: scanData.PaymentId,
          cartItems,
          selectedAddress,
          selectedPayment,

          orderDetails,
          DeliveryCharge,
          onlineCurrency,
          paymentObj: tempArr,
          specialSetInstruction,
          needChanges,
          saveCard,
          selectedCard,
          promo: PromoData,
        }),
      )
      //   dispatch(
      //     sendOrder({
      //       cartItems,
      //       selectedAddress,
      //       selectedPayment,
      //       totalAmount,
      //       orderDetails,
      //       DeliveryCharge,
      //       onlineCurrency,
      //       paymentObj: tempArr,
      //       specialSetInstruction,
      //       needChanges,
      //       saveCard,
      //       selectedCard,
      //       promo: PromoData,
      //     }),
      //   )
    }
  }
  // if (paymentMethods[4].Label === "Cash") {
  //   setPending(cashAmount)
  //   setCashAmount("")
  // }
  useEffect(() => {
    let pendingAmount = parseFloat(totalAmount) - parseFloat(cashAmount)
    let DueAmount = parseFloat(minimumOnlinePayment)
    let pendingCash = parseFloat(totalAmount) - parseFloat(minimumOnlinePayment)
    if (mutiPayment.find(e => e.HeaderLabel && e.HeaderLabel === "FROM Wallet")) {
      // console.log("<><><><><><><><><><><><><><><><><><><>")
    } else if (mutiPayment.find(e => e.HeaderLabel === "Online")) {
      // console.log(" ONLINE <><><><><><><><><><><><><><><><><><><>")
      setPending(DueAmount)
      setCashAmount(pendingCash.toString())
    }
    // else if (parseFloat(pendingAmount) < parseFloat(minimumOnlinePayment) && mutiPayment.find(e => e.HeaderLabel === "Online" && e.HeaderLabel === "Cash")) {
    //   // console.log("MIMINUM ONLINE PAYMENT", pendingCash, DueAmount)
    //   alert(`Mininmum Online payment Should be ${minimumOnlinePayment} LBP`)
    //   setPending(DueAmount)
    //   setCashAmount(pendingCash.toString())
    // }
    else {
      setMultiVocher([])
      setRedemAmount("")
      setPending(totalAmount)
      setCashAmount("")
    }
  }, [mutiPayment])

  const calculateSelectedPrice = data => {
    return data.reduce((prev, item) => prev + Number(item.Settlement), 0)
  }

  const calculateAmount = data => {
    let deductionAmount = calculateSelectedPrice(data)
    if (deductionAmount > totalAmount) {
      return 0
    } else {
      return totalAmount - deductionAmount
    }
  }

  useEffect(() => {
    if (Object.keys(selectedCard).length) {
      let selctedItem = GatewayToken.find(e => e.Id == selectedCard.Id)
      if (!selctedItem) {
        setSelectedCard({})
      }
    }
  }, [GatewayToken, selectedCard])
  // useEffect(() => {
  //   totalDueAmount()
  // }, [])
  // const totalDueAmount = async () => {
  //   const totalAmount = Number(subTotal) + Number(DeliveryCharge)
  //   let TotalDue = totalAmount - Number(cashAmount)
  //   console.log("TOTAL DUE FUNCTION STATEMENT", totalAmount, TotalDue)

  //   if (TotalDue < minimumOnlinePayment) {
  //     console.log("IF STATEMENT")
  //     alert(`Mininmum Online payment is ${minimumOnlinePayment}`)
  //     setPending(minimumOnlinePayment)
  //     // await setCashAmount(totalAmount - minimumOnlinePayment)
  //   }
  //   else {
  //     console.log("ELSE STATEMENT", TotalDue)
  //     setPending(TotalDue)
  //   }
  // }

  const checkBeforeOrder = () => {
    console.log("EVERY TIME CALLING???>>>>>>>>>>>>>>")
    let pendingAmount = parseFloat(totalAmount) - parseFloat(cashAmount)
    let DueAmount = parseFloat(minimumOnlinePayment)
    let pendingCash = parseFloat(totalAmount) - parseFloat(minimumOnlinePayment)
    if (mutiPayment.length) {
      let checkMethods = []

      mutiPayment.forEach(element => {
        checkMethods.push(element.Label)
      })

      if (
        checkMethods.includes("Credit card on delivery") &&
        (checkMethods.includes("Online Payment") || checkMethods.includes("Cash"))
      ) {
        alert("You cannot choose Credit card on delivery within Online Payment or cash ")
      } else if (
        parseFloat(pendingAmount) < parseFloat(minimumOnlinePayment) &&
        checkMethods.includes("Online Payment") &&
        checkMethods.includes("Cash")
      ) {
        // console.log("MIMINUM ONLINE PAYMENT", pendingCash, DueAmount)
        alert(`Mininmum Online payment Should be ${minimumOnlinePayment} LBP`)
        setPending(DueAmount)
        setCashAmount(pendingCash.toString())
      }
      // else if (checkMethods.includes("Cash")) {
      //   console.log("ONLY CASH AMOUNT SELECTED")
      //   Alert.alert(
      //     "Cash Payment",
      //     "Please confirm your order ",
      //     [
      //       {
      //         text: "Cancel",
      //         onPress: () => console.log("Cancel Pressed"),
      //         style: "cancel"
      //       },
      //       { text: "OK", onPress: () => onOrderConfirm() }
      //     ],
      //     { cancelable: false }
      //   );
      //   setPending(totalAmount)
      //   setCashAmount("")
      // }
      else {
        onOrderConfirm()
      }
    } else {
      alert("Please select payment")
    }
  }
  // useEffect(() => {
  //   if (paymentMethods.filter(e => e.Label === "Cash" && e.Label === "Online Payment")) {
  //     console.log("RERENDER >>>>>>>>>>>>>>>>>>>>>>>")
  //     setCashAmount("")
  //     setPending(totalAmount)
  //   }
  // }, [paymentMethods])
  // const singlePayment = () => {

  // }
  const totalAmount = scanData?.ReceiptAmount //Number(subTotal) + Number(DeliveryCharge)
  // console.log("TOTAL DUE", totalAmount)
  return (
    <>
      <View style={FULL}>
        <Wallpaper />
        <Header
          onLeftPress={() => {
            props.navigation.goBack()
          }}
          headerText={"Confirmation"}
          showHeaderText={true}
          leftIcon={"bullet"}
          style={style.header}
          showBackIcon={true}
          titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
          onMenuPress={() => {
            props.navigation.openDrawer()
          }}
        />
        {opnScanBilMdl && (
          <SuccessModal
            isVisible={opnScanBilMdl}
            statusMessage={scanData?.status === true ? "Success" : `UH-OH`}
            message={scanData?.status === true ? `Success` : `Something went wrong try again`}
          />
        )}
        {openPaymentMdl && (
          <SuccessModal
            isVisible={openPaymentMdl}
            statusMessage={dineInOrderData?.status === true ? "Success" : `UH-OH`}
            message={dineInOrderData?.status === true ? `Success` : `Something went wrong try again`}
          />
        )}
        <KeyboardAwareScrollView style={{ flex: 1 }}>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 20,
              paddingBottom: 20,
            }}
          >
            <Image style={{ width: 60, height: 60 }} source={getIcon("mapicon")} />
            <Text
              style={[
                style.fontFam,
                {
                  fontSize: 16,
                  color: color.primaryColor,
                  paddingTop: 20,
                  fontFamily: fonts.hBold,
                },
              ]}
            >
              YOU WILL EARN {parseInt(scanData?.StarsCollection)} STARS
              {/* <Image resizeMode="contain" height={18} width={18} style={{height: 18, width: 18}} source={getIcon("close")} /> */}
            </Text>
          </View>

          <View style={{}}>
            <View style={[style.grayHeader, { paddingLeft: 15 }]}>
              <Text style={[style.fontFam, { fontFamily: fonts.hBold, fontSize: 12 }]}>
                PAYMENT MODE
              </Text>
            </View>
            <View style={{ padding: 10 }}>
              <PaymentModeRadio
                paymentMethods={paymentMethods}
                onPress={value => {
                  if (value === 0 && minimumOnlinePayment > totalAmount) {
                    alert(`Mininmum Cart Price is ${minimumOnlinePayment}`)
                  } else if (value === 4) {
                    setselectedPayment(value)
                  }
                  // else if(value === 1)
                  else {
                    setselectedPayment(value)
                    handlePayment(value)
                  }
                }}
                selectedIndex={selectedPayment}
                selectedCurrency={currency => setOnlineCurrency(currency)}
                onSaveCard={() => setSavedCardVisible(true)}
                cardInfo={selectedCard}
                onNewCardPress={() => setSelectedCard({})}
                saveCard={saveCard}
                onClick={() => setSaveCard(!saveCard)}
                // Muti Selcetion Payment Array
                loyalityDetail={loyaltyCornerDets}
                mutiPayment={mutiPayment}
                onMutiPress={data => setMultiPayment(data)}
                minimumOnlinePayment={minimumOnlinePayment}
                totalAmount={totalAmount}
                onRedeemAmount={e => setRedemAmount(e)}
                onMultiSelectVoucher={data => setMultiVocher(data)}
                onChangeAmount={e => setCashAmount(e)}
                cashAmount={cashAmount}
              />
            </View>
          </View>
          <Loading isLoadings={isLoading || isPaymentLoading} />
          <View style={{ height: 20 }}></View>
        </KeyboardAwareScrollView>
        <View style={{paddingHorizontal: 15}}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 5 }}
          >
            <Text style={[style.fontFam, { fontSize: 16, fontFamily: fonts.hBold }]}>
              Receipt Amount{" "}
            </Text>
            <Text style={[style.fontFam, { fontSize: 16, color: "#fff", fontFamily: fonts.hBold }]}>
              {/* {`${parseFloat(totalAmount)} LBP`} */}
              {formatMoney(totalAmount)} LBP
            </Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 5 }}>
            <Text style={[style.fontFam, { fontSize: 16, fontFamily: fonts.hBold }]}>
              Total Due
            </Text>
            <PriceFormat
              style={[style.fontFam, { fontSize: 16, color: "#fff", fontFamily: fonts.hBold }]}
              price={
                paymentMethods?.filter(e => e.Label === "Cash") &&
                paymentMethods?.filter(e => e.Label === "Online Payment")
                  ? pending
                  : totalAmount
              }
            />
          </View>
        </View>
        <View
          style={[
            style.bottomTotal,
            {
              paddingRight: 15,
              justifyContent: "flex-end",
              backgroundColor: "#000",
              paddingBottom: 25,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              dispatch(emptyCart())
              props.navigation.navigate("Home")
            }}
          >
            <Text style={[style.fontFam, { fontSize: 14, color: "red" }]}>DELETE THIS ORDER </Text>
          </TouchableOpacity>
        </View>
        <BottomButton onPress={checkBeforeOrder} label={"CONFIRM"} />

        <SavedCardsModal
          defaultCurrency={onlineCurrency}
          visible={isSavedCardVisible}
          cardArr={GatewayToken}
          totalAmount={parseFloat(subTotal) + parseFloat(DeliveryCharge)}
          onLeftPress={() => setSavedCardVisible(false)}
          selectedCard={selectedCard}
          onCardSelection={item => setSelectedCard(item)}
          onPay={() => {
            // onOrderConfirm()
            checkBeforeOrder()
            setSavedCardVisible(false)
          }}
          onDelete={cardId => dispatch(deleteCard(cardId))}
        />
      </View>
    </>
  )
}

const FULL: ViewStyle = { flex: 1, backgroundColor: color.black50 }

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: 60,
    backgroundColor: color.black,
  },
  pickerStyle: {
    fontSize: 11,
    color: "#fff",
    paddingRight: 30,
  },
  fontFam: {
    fontFamily: "Helvetica",
  },
  grayHeader: {
    padding: 3,
    backgroundColor: color.darkGray,
  },
  bottomTotal: {
    width: "100%",
    paddingHorizontal: 20,
    backgroundColor: color.black,
    height: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
  },
  verifyMessage: {
    paddingLeft: 35,
    paddingRight: 35,
    paddingTop: 10,
    justifyContent: "center",
    alignContent: "center",
    flexDirection: "row",
  },
})
const placeholder = {
  label: "No change",
  value: null,
  color: "#9EA0A4",
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: "purple",
    borderRadius: 8,
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
})
