import React, { useEffect, useState } from "react"
import { View, Image, Text, TouchableOpacity, ScrollView, TextInput } from "react-native"
import styles from "./styles"
import getIcon from "../../components/utils/getIcon"
import { Wallpaper } from "../../components"
import { color } from "../../theme"
import BottomButton from "../../components/button/BottomButton"
import { useDispatch, useSelector } from "react-redux"
import { get } from "lodash"
import formatMoney from "../../utils/moneyFormat"
import VoucherContainer from "../confirmation/VoucherContainer"
import { deleteCard, dineInPayment } from "../../redux/actions"
import ASaveCard from "../../components/radio/ASaveCard"
import SavedCardsModal from "../../components/SavedCardsModal"
import { SafeAreaView } from "react-native-safe-area-context"
import { WebView } from "react-native-webview"
import { AndroidBackHandler } from "../../components/AndroidBackHandler"

const StarRedeem = ({ navigation, route }) => {
  const dispatch = useDispatch()
  const loyalityDetail = useSelector(state => state.loyality.loyalityDetail)
  const paymentMethods = useSelector(state => state.settings.paymentMethods)
  const GatewayToken = useSelector(state => state.settings.GatewayToken)
  const dineDetails = useSelector(state => state.orders.dineDetails)
  const [mutiPayment, setMultiPayment] = useState([])
  const [redeemAmount, setRedemAmount] = useState("")
  const [multiSelectVoucher, setMultiVocher] = useState([])
  const [cashAmount, setCashAmount] = useState("")
  const [isNewCard, setNewCard] = useState(0)
  const [onlineCurrency, setOnlineCurrency] = useState("")
  const [saveCard, setSaveCard] = useState(false)
  const [isSavedCardVisible, setSavedCardVisible] = useState(false)
  const [selectedCard, setSelectedCard] = useState({})
  const totalAmount = get(route, "params.starInfo.TotalAmount")
  const [isWeb, setIsWeb] = useState(get(dineDetails, "PaymentURL") ? true : false)
  const [status, setStatus] = useState("")

  useEffect(() => {
    if (get(dineDetails, "PaymentURL")) {
      setIsWeb(true)
      setStatus(dineDetails.PaymentStatus)
    }
  }, [dineDetails])

  useEffect(() => {
    if (Object.keys(selectedCard).length) {
      let selctedItem = GatewayToken.find(e => e.Id == selectedCard.Id)
      if (!selctedItem) {
        setSelectedCard({})
      }
    }
  }, [GatewayToken, selectedCard])

  const onClick = () => setSaveCard(!saveCard)

  const radioContainer = isValid => {
    return (
      <View
        style={[
          styles.radioContainer,
          {
            backgroundColor: isValid ? color.primaryColor : "transparent",
            borderColor: isValid ? color.primaryColor : color.white,
          },
        ]}
      />
    )
  }

  const renderOnlineContainer = (array, index) => {
    return (
      <View style={{ marginLeft: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {array[index].Currencies && isNewCard
            ? array[index].Currencies.map((currency, currencyIndex) => {
              return (
                <TouchableOpacity
                  onPress={() => setOnlineCurrency(currencyIndex == 1 ? "USD" : "LBP")}
                  key={currencyIndex}
                  style={[
                    styles.paymentContainer,
                    {
                      marginLeft: currencyIndex === 1 ? 20 : 0,
                    },
                  ]}
                >
                  {radioContainer(onlineCurrency === currency.Currency)}
                  <Text style={[styles.paymentText, { fontSize: 20 }]}>{currency.Currency}</Text>
                </TouchableOpacity>
              )
            })
            : null}
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 2 }}>
          <TouchableOpacity
            style={styles.paymentContainer}
            onPress={() => {
              setNewCard(1)
              setSelectedCard({})
            }}
          >
            {radioContainer(isNewCard)}
            <Text style={[styles.paymentText, { fontSize: 20 }]}>NEW CARD PAYMENT</Text>
          </TouchableOpacity>

          {isNewCard ? <ASaveCard saveCard={saveCard} onClick={onClick} /> : null}
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 2 }}>
          <TouchableOpacity
            style={styles.paymentContainer}
            onPress={() => {
              setSavedCardVisible(true)
              setNewCard(0)
              saveCard && onClick()
            }}
          >
            {radioContainer(get(selectedCard, "Card"))}
            <Text style={[styles.paymentText, { fontSize: 20 }]}>Saved Cards</Text>
          </TouchableOpacity>
          {get(selectedCard, "Card") ? (
            <Text style={styles.cardInfoText}>{get(selectedCard, "Card")}</Text>
          ) : null}
        </View>
      </View>
    )
  }

  const isExistPay = itemLabel => {
    let exist = false
    mutiPayment.filter(itemDetails => {
      if (itemDetails.Label == itemLabel) {
        exist = itemDetails.Label == itemLabel
      }
    })
    return exist
  }

  const onSelection = item => {
    if (!isExistPay(item.Label) && mutiPayment.length < 2) {
      let tempArr = [...mutiPayment]
      setMultiPayment([...tempArr, item])
      if (item.Label !== "Online Payment") {
        if (saveCard) {
          onClick()
        }
      }
    } else if (isExistPay(item.Label)) {
      let tempArr = Array.from(mutiPayment).filter(e => e.Label !== item.Label)
      setMultiPayment(tempArr)
    }
  }

  const checkBeforeOrder = () => {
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
      } else {
        onOrderConfirm()
      }
    } else {
      alert("Please select payment")
    }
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
          if (element.Name === "credit") {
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

    // console.log("at the end tempArr", tempArr)

    let checkAmount = calculateSelectedPrice(tempArr)

    // console.log("checkAmount", checkAmount)

    // console.log("temparr", tempArr)

    if (checkAmount > totalAmount) {
      alert("Your amount is more than total amount")
    } else {
      dispatch(
        dineInPayment({
          OrderId: get(route, "params.starInfo.OrderId"),
          paymentArr: tempArr,
          totalAmount,
        }),
      )
    }
  }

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

  const onNavigationStateChange = webViewState => {
    if (
      webViewState.url.includes("failed") ||
      webViewState.url.includes("fail") ||
      webViewState.url.includes("ERROR")
    ) {
      setStatus("Failed")
      setIsWeb(false)
      alert("sorry! Payment failed")
    }

    if (webViewState.url.includes("success")) {
      setStatus("Success")
      navigation.navigate("Home")
    }
  }

  // console.log("GatewayToken", GatewayToken)

  if (isWeb) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
        <WebView
          style={{ flex: 1, overflow: "hidden" }}
          source={{ uri: dineDetails.PaymentURL }}
          onNavigationStateChange={onNavigationStateChange}
          startInLoadingState={true}
        />
      </SafeAreaView>
    )
  } else {
    return (
      <AndroidBackHandler onBackPress={() => navigation.pop(1)}>
        <View style={styles.container}>
          <Wallpaper />
          {/* Header Container */}
          <TouchableOpacity style={styles.headerContainer} onPress={() => navigation.pop(2)}>
            <Image style={styles.backIcon} source={getIcon("backIcon")} />
            <Text style={styles.backButton}>BACK</Text>
          </TouchableOpacity>

          <ScrollView>
            <View style={styles.desContainer}>
              <Text style={styles.amountText}>
                {formatMoney(get(route, "params.starInfo.TotalAmount"))} LBP
              </Text>
              <Text style={[styles.title, { color: "#fff" }]}>
                {get(route, "params.starInfo.Points")} STARS{" "}
                <Text style={styles.title}>WIll BE ADDED</Text>
              </Text>
              <Text style={styles.title}>TO YOUR ACCOUNT</Text>
            </View>

            {/* SETTLE CONTAINER */}

            <View style={{ paddingVertical: 40, paddingHorizontal: "12%" }}>
              <Text style={styles.settleText}>You can settle this:</Text>

              {paymentMethods
                .filter((e, i, array) => {
                  return (
                    e.HeaderLabel === null ||
                    i == array.findIndex(name2 => e.HeaderLabel == name2.HeaderLabel)
                  )
                })
                .map((e, i, array) => {
                  return (
                    <View key={i}>
                      <TouchableOpacity
                        onPress={() => onSelection(e)}
                        style={styles.paymentContainer}
                      >
                        <View
                          style={[
                            styles.radioContainer,
                            {
                              backgroundColor: isExistPay(e.Label) ? color.white : "transparent",
                            },
                          ]}
                        />
                        {get(e, "HeaderLabel") ? (
                          <Text style={styles.paymentText}>{e.HeaderLabel}</Text>
                        ) : e.HeaderLabel == null ? (
                          <Text style={styles.paymentText}>{e.Label}</Text>
                        ) : null}

                        {e.Label === "Cash" && isExistPay("Cash") && isExistPay("Online Payment") && (
                          <View style={{ width: "50%", marginLeft: 20, height: 35 }}>
                            <TextInput
                              underlineColorAndroid="transparent"
                              placeholderTextColor="rgb(122,121,116)"
                              placeholder="ENTER AMOUNT IN LBP"
                              style={styles.inputContainer}
                              autoCorrect={false}
                              onChangeText={e => setCashAmount(e)}
                              keyboardType={"number-pad"}
                            />
                          </View>
                        )}
                      </TouchableOpacity>
                      {isExistPay("Online Payment") &&
                        e.Label === "Online Payment" &&
                        renderOnlineContainer(array, i)}
                    </View>
                  )
                })}
            </View>

            {isExistPay("Voucher") || isExistPay("Redeemable Amount") ? (
              <>
                <View style={styles.seprator} />
                <VoucherContainer
                  loyalityDetail={loyalityDetail}
                  onRedeemAmount={e => setRedemAmount(e)}
                  onMultiSelectVoucher={data => setMultiVocher(data)}
                  totalAmount={totalAmount}
                />
              </>
            ) : null}
          </ScrollView>

          <SavedCardsModal
            defaultCurrency={onlineCurrency}
            visible={isSavedCardVisible}
            cardArr={GatewayToken || []}
            totalAmount={totalAmount}
            onLeftPress={() => setSavedCardVisible(false)}
            selectedCard={selectedCard}
            onCardSelection={item => setSelectedCard(item)}
            onPay={() => {
              checkBeforeOrder()
              setSavedCardVisible(false)
            }}
            onDelete={cardId => dispatch(deleteCard(cardId))}
          />
          <BottomButton onPress={checkBeforeOrder} />
        </View>
      </AndroidBackHandler>
    )
  }
}

export default StarRedeem
