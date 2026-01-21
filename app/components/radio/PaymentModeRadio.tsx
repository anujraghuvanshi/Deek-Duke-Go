import React, { Component } from "react"
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from "react-native"
import { color } from "../../theme"
import ASaveCard from "./ASaveCard"
import { fonts } from "../../theme/fonts"
import get from "lodash.get"
import VoucherContainer from "../../screens/confirmation/VoucherContainer"
import getIcon from "../utils/getIcon"
import _ from "lodash"

interface Props {
  onPress?: (itemIndex: number) => void
  selectedIndex?: any
  selectedQunatity?: number
  buttonsArray?: any[]
  selectedCurrency: any
  paymentMethods: any
  onSaveCard: any
  cardInfo: any
  onNewCardPress: () => any
  saveCard: boolean
  onClick: () => void
  loyalityDetail: any
  loyaltyCornerDets: any
  mutiPayment: any[]
  onMutiPress: any
  minimumOnlinePayment: any
  totalAmount: any
  onRedeemAmount: (e: any) => any
  onMultiSelectVoucher: (data: any) => any
  onChangeAmount: (e: any) => any
  cashAmount: string
}

interface State {
  currency: any
  selectedIndex: any
  isNewCard: any
  payArr: any[]
}

export default class PaymentModeRadio extends Component<Props, State> {
  constructor(props) {
    super(props)
    this.state = {
      selectedIndex: -1,
      isNewCard: 0,
      currency: -1,
      payArr: props.mutiPayment,
    }
  }

  newCardPress = () => {
    const { onNewCardPress } = this.props
    this.setState({ isNewCard: true })
    onNewCardPress()
  }

  onPaymentItemPress = index => {
    const { onPress, onClick, onNewCardPress, saveCard } = this.props
    onPress(index)
    if (index === 0) {
    } else {
      if (saveCard) {
        onClick()
      }
      onNewCardPress()
      this.setState({ isNewCard: false })
    }
  }

  isExistPay = itemLabel => {
    const { mutiPayment } = this.props
    let exist = false
    mutiPayment.filter(itemDetails => {
      if (itemDetails.Label == itemLabel) {
        exist = itemDetails.Label == itemLabel
      }
    })
    return exist
  }

  onSelection = item => {
    const {
      onMutiPress,
      minimumOnlinePayment,
      totalAmount,
      mutiPayment,
      onClick,
      saveCard,
    } = this.props
    if (!this.isExistPay(item.Label) && this.state.payArr.length < 2) {
      if (item.Label === "Online Payment" && minimumOnlinePayment > totalAmount) {
        alert(`Mininmum Cart Price is ${minimumOnlinePayment}`)
      } else {
        let tempArr = [...mutiPayment]
        this.setState({ payArr: [...tempArr, item] })
        onMutiPress([...tempArr, item])
      }

      if (item.Label !== "Online Payment") {
        if (saveCard) {
          onClick()
        }
      }
    } else if (this.isExistPay(item.Label)) {
      let tempArr = Array.from(this.state.payArr).filter(e => e.Label !== item.Label)
      this.setState({ payArr: tempArr })
      onMutiPress(tempArr)
    }
  }

  renderCircleContainer = (item, index) => {
    return (
      <TouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={() => {
          // this.onPaymentItemPress(index)
          this.onSelection(item)
        }}
      >
        {this.isExistPay(item.Label) ? (
          <Image
            resizeMode="contain"
            style={styles.tickIcon(false)}
            source={getIcon("fillRadio")}
          />
        ) : (
            <Image resizeMode="contain" style={styles.tickIcon(false)} source={getIcon("radio")} />
          )}
      </TouchableOpacity>
    )
  }

  render() {
    const {
      onPress,
      selectedIndex,
      selectedCurrency,
      paymentMethods,
      onSaveCard,
      cardInfo,
      onClick,
      saveCard,
      onRedeemAmount,
      onMultiSelectVoucher,
      loyalityDetail,
      loyaltyCornerDets,
      onChangeAmount,
      cashAmount,
      totalAmount,
      minimumOnlinePayment,
    } = this.props
    //@ts-ignore
    const { isNewCard, currency } = this.state
    console.log("METHODS==== ===== ====", paymentMethods)
    return (
      <View>
        {paymentMethods
          .filter((e, i, array) => {
            return (
              e.HeaderLabel === null ||
              i == array.findIndex(name2 => e.HeaderLabel == name2.HeaderLabel)
            )
          })
          .map((e, index, array) => {
            return (
              <View key={index}>
                <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 5 }}>
                  {get(e, "HeaderLabel") ? (
                    <>
                      {this.renderCircleContainer(e, index)}
                      <Text
                        onPress={() => {
                          this.onSelection(e)
                        }}
                        style={styles.paymentLabel}
                      >
                        {e.HeaderLabel}
                      </Text>
                    </>
                  ) : e.HeaderLabel == null ? (
                    <>
                      {this.renderCircleContainer(e, index)}
                      <Text
                        onPress={() => {
                          this.onSelection(e)
                        }}
                        style={styles.paymentLabel}
                      >
                        {e.Label}
                      </Text>
                      
                      {e.Label === "Online Payment" && (
                        <View style={{marginLeft: 5}}>
                          <Text style={{color: color.gray}}>
                            (Min. 5,000 LBP)
                          </Text>
                        </View>
                      )}
                      
                      {e.Label === "Cash" &&
                        this.isExistPay("Cash") &&
                        this.isExistPay("Online Payment") && (
                          <TextInput
                            value={cashAmount.replace(/[^0-9]/g, '')}
                            underlineColorAndroid="transparent"
                            placeholderTextColor="rgb(122,121,116)"
                            placeholder="ENTER AMOUNT IN LBP"
                            style={styles.inputContainer}
                            autoCorrect={false}
                            onChangeText={onChangeAmount}
                            keyboardType={"number-pad"}
                          />
                        )}
                      
                    </>
                  ) : null}
                </View>

                {this.isExistPay("Online Payment") && e.Label === "Online Payment" && (
                  <View style={{ marginLeft: 20, marginVertical: 5 }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      {/* New card Payment */}

                      <View>
                        <View
                          style={{ flexDirection: "row", alignItems: "center", marginVertical: 2 }}
                        >
                          <TouchableOpacity onPress={this.newCardPress}>
                            {isNewCard ? (
                              <Image
                                resizeMode="contain"
                                style={styles.tickIcon(true)}
                                source={getIcon("fillRadio")}
                              />
                            ) : (
                                <Image
                                  resizeMode="contain"
                                  style={styles.tickIcon(true)}
                                  source={getIcon("radio")}
                                />
                              )}
                          </TouchableOpacity>

                          <Text onPress={this.newCardPress} style={styles.currencyLabel}>
                            New Card Payment
                          </Text>
                          {/* CheckBox */}
                          {isNewCard ? <ASaveCard saveCard={saveCard} onClick={onClick} /> : null}
                        </View>

                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginLeft: 25,
                            marginVertical: 5,
                          }}
                        >
                          {array[index].Currencies && isNewCard
                            ? array[index].Currencies.map((currency, currencyIndex) => {
                              return (
                                <View
                                  key={currencyIndex}
                                  style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    marginLeft: currencyIndex === 1 ? 10 : 0,
                                  }}
                                >
                                  <RenderRadioButton
                                    selectedIndex={this.state.currency}
                                    index={currencyIndex}
                                    onPress={() => {
                                      this.setState({
                                        currency: currencyIndex,
                                      })
                                      selectedCurrency(currencyIndex == 1 ? "USD" : "LBP")
                                    }}
                                    small={true}
                                  />

                                  <Text
                                    onPress={() => {
                                      this.setState({
                                        currency: currencyIndex,
                                      })
                                      selectedCurrency(currencyIndex == 1 ? "USD" : "LBP")
                                    }}
                                    style={styles.currencyLabel}
                                  >
                                    {currency.Currency}
                                  </Text>
                                </View>
                              )
                            })
                            : null}
                        </View>
                      </View>
                    </View>

                    <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 5 }}>
                      <TouchableOpacity
                        onPress={() => {
                          onSaveCard()
                          this.setState({ isNewCard: false })
                          saveCard && onClick()
                        }}
                      >
                        {get(cardInfo, "Card") ? (
                          <Image
                            resizeMode="contain"
                            style={styles.tickIcon(true)}
                            source={getIcon("fillRadio")}
                          />
                        ) : (
                            <Image
                              resizeMode="contain"
                              style={styles.tickIcon(true)}
                              source={getIcon("radio")}
                            />
                          )}
                      </TouchableOpacity>
                      <Text
                        onPress={() => {
                          onSaveCard()
                          this.setState({ isNewCard: false })
                          saveCard && onClick()
                        }}
                        style={styles.currencyLabel}
                      >
                        Saved Cards
                      </Text>
                    </View>
                    {get(cardInfo, "Card") ? (
                      <Text style={styles.cardInfoText}>{get(cardInfo, "Card")}</Text>
                    ) : null}
                  </View>
                )}
              </View>
            )
          })}

        {this.isExistPay("Voucher") || this.isExistPay("Redeemable Amount") ? (
          <VoucherContainer
            loyalityDetail={loyalityDetail}
            loyaltyCornerDets={loyaltyCornerDets}
            onRedeemAmount={onRedeemAmount}
            onMultiSelectVoucher={onMultiSelectVoucher}
            totalAmount={totalAmount}
            fromConfirmation={true}
          />
        ) : null}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  circleCheckTopContainer: {
    height: 22,
    width: 22,
    borderRadius: 22 / 2,
    padding: 2,
    backgroundColor: "transparent",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  circleInnerContainer: {
    backgroundColor: color.primaryColor,
    height: 10,
    width: 10,
    borderRadius: 5,
  },
  cardInfoText: {
    color: color.white,
    opacity: 0.6,
    marginLeft: 30,
    fontFamily: fonts.mRegular,
  },
  amountContainer: {
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 30,
  },
  selectText: {
    color: "#000",
    fontFamily: fonts.hBold,
    fontSize: 14,
  },
  walletContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    justifyContent: "space-between",
  },
  buttonContainer: {
    height: 30,
    width: "48%",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  amountChosen: {
    color: "white",
    fontFamily: fonts.hLight,
    fontWeight: "600",
    fontSize: 14,
  },
  paymentLabel: {
    fontSize: 16,
    color: color.white,
    marginLeft: 15,
    fontFamily: fonts.hBold,
  },
  currencyLabel: {
    fontSize: 15,
    color: color.white,
    marginLeft: 15,
    fontFamily: fonts.hBold,
  },
  tickIcon: small => {
    return {
      height: small ? 20 : 22,
      width: small ? 20 : 22,
    }
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: color.white,
    borderRadius: 5,
    fontSize: 14,
    fontFamily: "BrushUp",
    color: "#FFFFFF",
    paddingHorizontal: 10,
    width: "50%",
    marginLeft: 20,
    height: 35,

  },
})

const RenderRadioButton = ({ selectedIndex, index, onPress, small }) => {
  return (
    <TouchableOpacity
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      onPress={() => onPress(index)}
    >
      {selectedIndex === index ? (
        <Image resizeMode="contain" style={styles.tickIcon(small)} source={getIcon("fillRadio")} />
      ) : (
          <Image resizeMode="contain" style={styles.tickIcon(small)} source={getIcon("radio")} />
        )}
    </TouchableOpacity>
  )
}
