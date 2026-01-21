import React, { useState, useRef } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  TextInput,
  Platform,
} from "react-native"
import { color, fonts } from "../../theme"
import get from "lodash.get"
import getIcon from "../../components/utils/getIcon"
import formatMoney from "../../utils/moneyFormat"

const VoucherContainer = ({
  loyalityDetail,
  selectedVoucher,
  onRedeemAmount,
  onMultiSelectVoucher,
  totalAmount,
  fromConfirmation,
}) => {
  const flatRef = useRef(null)
  const [voucher, setVoucher] = useState(false)
  const [scrollIndex, setScrollIndex] = useState(0)
  const [multiSelectVoucher, setMultiVocher] = useState([])
  const [redeemAmount, setRedemAmount] = useState("")

  const scrollPrev = () => {
    if (scrollIndex === 0) {
    } else {
      flatRef.current &&
        flatRef.current.scrollToOffset({ animated: true, offset: scrollIndex - 95 })
      setScrollIndex(scrollIndex - 95)
    }
  }

  const scrollNext = () => {
    let letArr = [],
      scrollableWidth = 0
    loyalityDetail.Vouchers.forEach(item => {
      if (item.Vouchers) {
        item.Vouchers.forEach(e => {
          letArr.push(e)
        })
      }
    })

    scrollableWidth = letArr.length

    if (scrollIndex === 0) {
      flatRef.current && flatRef.current.scrollToOffset({ animated: true, offset: 95 })
      setScrollIndex(95)
    } else {
      if (scrollIndex < scrollableWidth * 95) {
        flatRef.current &&
          flatRef.current.scrollToOffset({ animated: true, offset: scrollIndex + 95 })
        setScrollIndex(scrollIndex + 95)
      }
    }
  }

  const onVoucherSelection = item => {
    if (voucherExist(item.Id)) {
      let filterArr = Array.from(multiSelectVoucher).filter(e => e.Id !== item.Id)
      setMultiVocher(filterArr)
      onMultiSelectVoucher(filterArr)
    } else {
      let tempArr = [...multiSelectVoucher]

      if (calculateAmount([...tempArr, item]) <= totalAmount) {
        setMultiVocher([...tempArr, item])
        onMultiSelectVoucher([...tempArr, item])
      } else {
        // console.log("calculateAmount", calculateAmount([...tempArr, item]))

        if (!multiSelectVoucher.length) {
          let obj = { ...item }
          obj.Value = totalAmount
          setMultiVocher([...tempArr, obj])
          onMultiSelectVoucher([...tempArr, obj])
        } else {
          alert("You cannot select more voucher")
        }
      }
    }
  }

  const calculateAmount = data => {
    return data.reduce((acc, item) => acc + item.Value, 0)
  }

  const voucherExist = itemId => {
    let exist = false
    multiSelectVoucher.filter(itemDetails => {
      if (itemDetails.Id == itemId) {
        exist = itemDetails.Id == itemId
      }
    })
    return exist
  }

  // console.log("mutiSelectVoucher", multiSelectVoucher)
  // console.log("object ", totalAmount)
  // console.log("SELECTED voucher",)
  return (
    <>
      <View
        style={[
          styles.flexContainer,
          { marginVertical: 20, marginHorizontal: fromConfirmation ? 0 : 20 },
        ]}
      >
        {fromConfirmation ? (
          <View style={[styles.flexContainer, { justifyContent: "space-between" }]}>
            <TouchableOpacity
              onPress={() => setVoucher(true)}
              style={[
                styles.touchableContainer,
                { backgroundColor: voucher ? color.primaryColor : color.white },
              ]}
            >
              <Text style={[styles.touchableText, { color: voucher ? color.white : color.black }]}>
                Vouchers
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setVoucher(false)}
              style={[
                styles.touchableContainer,
                { backgroundColor: !voucher ? color.primaryColor : color.white },
              ]}
            >
              <Text style={[styles.touchableText, { color: !voucher ? color.white : color.black }]}>
                Redeemable Amount
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
            <>
              <View style={styles.flexContainer}>
                <TouchableOpacity
                  style={[
                    styles.checkBox,
                    {
                      backgroundColor: voucher ? "#fff" : "transparent",
                    },
                  ]}
                  hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
                  onPress={() => setVoucher(true)}
                ></TouchableOpacity>
                <Text
                  // onPress={() => setVoucher(true)} 
                  style={styles.voucher}>
                  Voucher
              </Text>
              </View>
              <View style={[styles.flexContainer, { marginLeft: 25 }]}>
                <TouchableOpacity
                  style={[
                    styles.checkBox,
                    {
                      backgroundColor: !voucher ? "#fff" : "transparent",
                    },
                  ]}
                  hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
                  onPress={() => setVoucher(false)}
                ></TouchableOpacity>
                <Text
                  // onPress={() => {
                  //   setVoucher(false)
                  // }}
                  style={styles.voucher}
                >
                  REDEEMABLE AMOUNT
              </Text>
              </View>
            </>
          )}
      </View>

      {/*  */}
      <View style={styles.seprator} />

      {/*  */}

      {voucher ? (
        <View style={[styles.flexContainer, styles.starsContainer]}>
          <Text
            style={[
              styles.voucher,
              { fontSize: 23, flexBasis: "30%" },
              fromConfirmation ? { fontFamily: fonts.hLight, fontSize: 16 } : {},
            ]}
          >
            Vouchers:
          </Text>
          <View style={{ flexDirection: "row", flex: 1 }}>
            {get(loyalityDetail, "Vouchers", "[]").length ? (
              <TouchableOpacity style={{ justifyContent: "center" }} onPress={scrollPrev}>
                <Image
                  style={{ height: 15, width: 15, tintColor: "rgb(154,154,154)" }}
                  source={getIcon("previous")}
                />
              </TouchableOpacity>
            ) : null}

            <FlatList
              ref={flatRef}
              horizontal
              // scrollEnabled={false}
              data={get(loyalityDetail, "Vouchers", "[]")}
              renderItem={({ item }) => {
                return get(item, "Vouchers", "[]").map((e, i) => {
                  return (
                    <TouchableOpacity
                      key={i}
                      style={{ alignItems: "center" }}
                      onPress={() => onVoucherSelection(e)}
                    >
                      {Platform.OS === "android" && voucherExist(e.Id) ? (
                        <View style={styles.borderContainer} />
                      ) : null}

                      <Image
                        resizeMode="contain"
                        style={[
                          styles.voucherIcon,
                          Platform.OS === "ios"
                            ? {
                              borderWidth: voucherExist(e.Id) ? 1 : 0,
                              borderRadius: 40,
                              borderColor: color.white,
                            }
                            : {},
                        ]}
                        source={{ uri: item.Icon }}
                      />
                      <Text
                        style={[
                          styles.voucherValue,
                          {
                            color:
                              voucherExist(e.Id)
                                ? color.primaryColor
                                : color.white,
                          },
                        ]}
                      >
                        {formatMoney(e.Value)}
                      </Text>
                    </TouchableOpacity>
                  )
                })
              }}
              keyExtractor={(_, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              ListEmptyComponent={() => <Text style={styles.emptyVoucher}>No voucher found</Text>}
            />
            {get(loyalityDetail, "Vouchers", "[]").length ? (
              <TouchableOpacity style={{ justifyContent: "center" }} onPress={scrollNext}>
                <Image
                  style={{ height: 15, width: 15, tintColor: "rgb(154,154,154)" }}
                  source={getIcon("next")}
                />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      ) : (
          <>
            <View style={[styles.flexContainer, styles.starsContainer]}>
              <Text
                style={[
                  styles.voucher,
                  { fontSize: 23 },
                  fromConfirmation ? { fontFamily: fonts.hLight, fontSize: 16 } : {},
                ]}
              >
                Amount:
            </Text>
              <Text
                style={[
                  styles.voucher,
                  { fontSize: 23 },
                  fromConfirmation ? { fontFamily: fonts.hBold, fontSize: 16 } : {},
                ]}
              >
                {formatMoney(get(loyalityDetail, "TotalAmounts", "0,00"))} LBP
            </Text>
            </View>

            <View style={[styles.flexContainer, styles.starsContainer]}>
              <Text
                style={[
                  styles.voucher,
                  { fontSize: 23, flexBasis: "54%" },
                  fromConfirmation
                    ? { fontFamily: fonts.hLight, fontSize: 16, flexBasis: "40%" }
                    : {},
                ]}
              >
                {fromConfirmation ? "Amount Chosen" : "REDEEMABLE AMOUNT:"}
              </Text>
              <View
                style={[styles.amountContainer, fromConfirmation ? { width: "50%", height: 30 } : {}]}
              >
                <TextInput
                  value={redeemAmount}
                  placeholderTextColor="#000"
                  placeholder="Enter Amount"
                  style={styles.inputContainer}
                  keyboardType={"number-pad"}
                  onChangeText={e => {
                    if (Number(loyalityDetail.TotalAmounts) > Number(e)) {
                      if (Number(e) <= totalAmount) {
                        setRedemAmount(e)
                        onRedeemAmount(e)
                      } else {
                        alert("Your amount is greater than total amount")
                      }
                    } else {
                      alert("Insufficient amount in wallet")
                    }
                  }}
                />
                {!fromConfirmation ? (
                  <Image style={{ height: 12, width: 12 }} source={getIcon("filledDownArrow")} />
                ) : null}
              </View>
            </View>
          </>
        )}
    </>
  )
}

export default VoucherContainer

const styles = StyleSheet.create({
  flexContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  starsContainer: {
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  starText: {
    flexBasis: "45%",
    fontSize: 25,
    fontFamily: "BrushUp",
  },
  boostContainer: {
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
    backgroundColor: color.primaryColor,
    borderRadius: 30,
  },
  reedemAmount: {
    fontSize: 27,
    fontFamily: "BrushUp",
  },
  friend: {
    fontSize: 25,
    paddingHorizontal: 20,
    fontFamily: "BrushUp",
    marginTop: 20,
    color: color.primary,
  },
  voucher: {
    fontSize: 22,
    fontFamily: "BrushUp",
    marginLeft: 10,
    color: color.white,
  },
  amountContainer: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    width: "38%",
    backgroundColor: "#fff",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  loyaltyText: {
    fontFamily: fonts.helevetica,
  },
  scanBill: {
    fontSize: 17,
    fontFamily: fonts.hBold,
  },
  myOrder: {
    fontFamily: fonts.helevetica,
    fontSize: 16,
  },
  selectText: {
    color: "#000",
    fontFamily: fonts.hBold,
    fontSize: 14,
  },
  checkBox: {
    height: 15,
    width: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#fff",
  },
  seprator: {
    height: 1,
    width: "100%",
    backgroundColor: color.whiteHalf,
  },
  voucherValue: {
    fontSize: 12,
    fontWeight: "800",
    color: color.white,
  },
  voucherIcon: {
    height: 80,
    width: 80,
    marginHorizontal: 15,
  },
  inputContainer: {
    color: "#000",
    fontFamily: fonts.hBold,
    fontSize: 14,
    width: "80%",
    textAlign: "center",
    height: 45,
  },
  borderContainer: {
    height: 80,
    width: 80,
    borderRadius: 40,
    borderWidth: 1,
    position: "absolute",
    borderColor: color.gray,
  },
  touchableContainer: {
    height: 30,
    backgroundColor: color.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    width: "48%",
    borderRadius: 20,
  },
  touchableText: {
    fontFamily: fonts.hBold,
    fontSize: 14,
  },
  emptyVoucher: {
    color: color.white,
    fontSize: 23,
    fontFamily: "BrushUp",
    marginLeft: 15,
  },
})
