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
import getIcon from "../utils/getIcon"
import formatMoney from "../../utils/moneyFormat"

const VoucherCard = ({
  loyalityDetail,
  voucherList,
  amount,
  onChangeAmount,
  selectedContact,
  onContact,
  isHide,
  onVoucher,
  selectedVoucher,
}) => {
  const flatRef = useRef(null)
  const [voucher, setVoucher] = useState(false)
  const [scrollIndex, setScrollIndex] = useState(0)

  const scrollPrev = () => {
    if (scrollIndex === 0) {
    } else {
      flatRef.current &&
        flatRef.current.scrollToOffset({ animated: true, offset: scrollIndex - 95 })
      setScrollIndex(scrollIndex - 95)
    }
  }

  // const scrollNext = () => {
  //   let letArr = [],
  //     scrollableWidth = 0
  //   loyalityDetail.Vouchers.forEach(item => {
  //     if (item.Vouchers) {
  //       item.Vouchers.forEach(e => {
  //         letArr.push(e)
  //       })
  //     }
  //   })

  let allVouchers = voucherList?.data?.vouchers?.earned.concat(
    voucherList?.data?.vouchers?.redeemed,
    voucherList?.data?.vouchers?.expired,
  )
  const scrollNext = () => {
    let letArr = [],
      scrollableWidth = 0
    // loyalityDetail.Vouchers.forEach(item => {
    allVouchers?.forEach(item => {
      // if (item.Vouchers) {
      // if (item.Vouchers) {
      //   item.Vouchers.forEach(e => {
      //     letArr.push(e)
      //   })
      // }
      letArr.push(item)
    })

    scrollableWidth = letArr?.length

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
  console.log("VOUCHERS ===== =====", get(loyalityDetail, "Vouchers", "[]")?.length)
  console.log("allVouchers ===== =====", allVouchers?.length)
  return (
    <>
      <View style={[styles.flexContainer, styles.vouchersWrapper, {marginLeft: '13%'}]}>
        <View style={[styles.flexContainer, {flex: 1}]}>
          <TouchableOpacity
            style={[styles.voucherSection, {borderColor: voucher ? color.primary : color.white, paddingBottom: 20}]}
            onPress={() => setVoucher(true)}
          >
            <Text onPress={() => setVoucher(true)} style={[styles.voucher, {color: voucher? color.primary : color.white, textAlign: 'center' }]}>
              Vouchers
            </Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.flexContainer, {  flex: 1}]}>
          <TouchableOpacity
            style={[ styles.voucherSection ,{borderColor: !voucher ? color.primary : color.white}]}
            onPress={() => setVoucher(false)}
          >
            <Text
              onPress={() => {
                setVoucher(false)
              }}
              style={[styles.voucher, {color: !voucher? color.primary : color.white, textAlign: 'center' }]}
            >
              REDEEMABLE AMOUNT
            </Text>
          </TouchableOpacity>
          
        </View>
      </View>

      {voucher ? (
        <View style={[styles.flexContainer, styles.starsContainer]}>
          <Text style={[styles.voucher, { fontSize: 21, flexBasis: "30%" }]}>Vouchers:</Text>
          <View style={{ flexDirection: "row", flex: 1 }}>
            {/* {get(loyalityDetail, "Vouchers", "[]").length > 1 ? ( */}
            {allVouchers?.length > 1 ? (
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
              // style={{ width: 20 }}
              contentContainerStyle={{
                // marginLeft: get(loyalityDetail, "Vouchers", "[]").length == 1 ? 100 : 0,
                marginLeft: allVouchers?.length == 1 ? 100 : 0,
              }}
              // scrollEnabled={false}
              // data={get(loyalityDetail, "Vouchers", "[]")}
              data={allVouchers}
              renderItem={({ item, i }) => {
                // return get(item, "Vouchers", "[]").map((e, i) => {
                console.log("fffff" + allVouchers?.length)
                return (
                  <TouchableOpacity
                    key={i}
                    style={{ alignItems: "center" }}
                    onPress={() => onVoucher(item)}
                  >
                    {Platform.OS === "android" &&
                    get(selectedVoucher, "voucherID") === item?.voucherID ? (
                      <View style={styles.borderContainer} />
                    ) : null}

                    <Image
                      resizeMode="contain"
                      style={[
                        styles.voucherIcon,
                        Platform.OS === "ios"
                          ? {
                              borderWidth:
                                get(selectedVoucher, "voucherID") === item?.voucherID ? 1 : 0,
                              borderRadius: 40,
                              borderColor: color.primary,
                            }
                          : {},
                      ]}
                      source={{ uri: item?.URL }}
                    />
                    <Text
                      style={[
                        styles.voucherValue,
                        {
                          color:
                            get(selectedVoucher, "voucherID") === item?.voucherID
                              ? color.primaryColor
                              : color.white,
                        },
                      ]}
                    >
                      {/* {item?.value} */}
                      {formatMoney(item?.value)}
                    </Text>
                  </TouchableOpacity>
                )
                // })
              }}
              keyExtractor={(_, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              ListEmptyComponent={() => <Text style={styles.emptyVoucher}>No voucher found</Text>}
            />
            {allVouchers?.length > 1 ? (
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
            <Text style={[styles.voucher, { fontSize: 23 }]}>Amount:</Text>
            <Text style={[styles.voucher, { fontSize: 23 }]}>
              {formatMoney(get(loyalityDetail, "TotalAmounts", "0,00"))} LBP
            </Text>
          </View>

          <View style={[styles.flexContainer, styles.starsContainer]}>
            <Text style={[styles.voucher, { fontSize: 23, flexBasis: "54%" }]}>
              REDEEMABLE AMOUNT:
            </Text>
            <View style={[
                styles.amountContainer, 
                { backgroundColor: 'transparent', borderColor: color.white, borderWidth: 1 } 
              ]}>
              <TextInput
                value={amount}
                placeholderTextColor={color.white}
                placeholder="Enter Amount"
                style={styles.inputContainer}
                onChangeText={onChangeAmount}
                keyboardType={"number-pad"}
              />
              {/* <Image style={{ height: 12, width: 12 }} source={getIcon("filledDownArrow")} /> */}
            </View>
          </View>
        </>
      )}

      {isHide ? null : (
        <View style={[styles.flexContainer, styles.starsContainer]}>
          <Text style={[styles.voucher, { fontSize: 23, flexBasis: "20%" }]}>TO:</Text>
          <TouchableOpacity 
            activeOpacity={0.7}
            style={[styles.amountContainer, {width: '80%'}]} 
            onPress={onContact}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.selectText,
                {
                  width: "80%",
                  textAlign: "center",
                  fontSize: 18,
                  fontFamily: "BrushUp",
                  color: color.white,
                },
              ]}
            >
              {get(selectedContact, "displayName")
                ? get(selectedContact, "displayName")
                : get(selectedContact, "givenName", "Select")}
            </Text>
            <Image
              style={{ height: 12, width: 12, tintColor: color.white }}
              source={getIcon("filledDownArrow")}
            />
          </TouchableOpacity>
        </View>
      )}
    </>
  )
}

export default VoucherCard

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
    width: "40%",
    backgroundColor: color.gray,
    borderRadius: 6,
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
    color: color.white,
    fontSize: 16,
    width: "80%",
    textAlign: "center",
    height: 45,
    fontFamily: "BrushUp",
  },
  borderContainer: {
    height: 80,
    width: 80,
    borderRadius: 40,
    borderWidth: 1,
    position: "absolute",
    borderColor: color.primary,
  },
  emptyVoucher: {
    color: color.white,
    fontSize: 23,
    fontFamily: "BrushUp",
    marginLeft: 15,
  },
  vouchersWrapper: {
    marginTop: 20,
    marginBottom: 5,
    marginHorizontal: 20,
    alignSelf: 'center'
  },
  voucherSection: {
    borderBottomWidth: 2, 
    width: '85%'

  }
})

// import React, { useState, useRef } from "react"
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   StyleSheet,
//   TextInput,
//   Platform,
// } from "react-native"
// import { color, fonts } from "../../theme"
// import get from "lodash.get"
// import getIcon from "../utils/getIcon"
// import formatMoney from "../../utils/moneyFormat"

// const VoucherCard = ({
//   voucherList,
//   amount,
//   onChangeAmount,
//   selectedContact,
//   onContact,
//   isHide,
//   onVoucher,
//   selectedVoucher,
// }) => {
//   const flatRef = useRef(null)
//   const [voucher, setVoucher] = useState(false)
//   const [scrollIndex, setScrollIndex] = useState(0)

//   const scrollPrev = () => {
//     if (scrollIndex === 0) {
//     } else {
//       flatRef.current &&
//         flatRef.current.scrollToOffset({ animated: true, offset: scrollIndex - 95 })
//       setScrollIndex(scrollIndex - 95)
//     }
//   }

//   let allVouchers = voucherList?.data?.vouchers?.earned.concat(voucherList?.data?.vouchers?.redeemed, voucherList?.data?.vouchers?.expired)
//   const scrollNext = () => {

//     let letArr = [],
//       scrollableWidth = 0
//     // loyalityDetail.Vouchers.forEach(item => {
//       allVouchers?.forEach(item => {
//       // if (item.Vouchers) {
//       if (item.Vouchers) {
//         item.Vouchers.forEach(e => {
//           letArr.push(e)
//         })
//       }
//     })

//     scrollableWidth = letArr.length

//     if (scrollIndex === 0) {
//       flatRef.current && flatRef.current.scrollToOffset({ animated: true, offset: 95 })
//       setScrollIndex(95)
//     } else {
//       if (scrollIndex < scrollableWidth * 95) {
//         flatRef.current &&
//           flatRef.current.scrollToOffset({ animated: true, offset: scrollIndex + 95 })
//         setScrollIndex(scrollIndex + 95)
//       }
//     }
//   }
//   console.log("VOUCHERS ===== =====", get(loyalityDetail, "Vouchers", "[]").length)
//   return (
//     <>
//       <View style={[styles.flexContainer, { marginVertical: 20, marginHorizontal: 20 }]}>
//         <View style={styles.flexContainer}>
//           <TouchableOpacity
//             style={[
//               styles.checkBox,
//               {
//                 backgroundColor: voucher ? "#fff" : "transparent",
//               },
//             ]}
//             hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
//             onPress={() => setVoucher(true)}
//           />
//           {/* </TouchableOpacity> */}
//           <Text onPress={() => setVoucher(true)} style={styles.voucher}>
//             Voucher
//           </Text>
//         </View>
//         <View style={[styles.flexContainer, { marginLeft: 25 }]}>
//           <TouchableOpacity
//             style={[
//               styles.checkBox,
//               {
//                 backgroundColor: !voucher ? "#fff" : "transparent",
//               },
//             ]}
//             hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
//             onPress={() => setVoucher(false)}
//           />
//           {/* </TouchableOpacity> */}
//           <Text
//             onPress={() => {
//               setVoucher(false)
//               // onVoucher(null)
//             }}
//             style={styles.voucher}
//           >
//             REDEEMABLE AMOUNT
//           </Text>
//         </View>
//       </View>

//       {/*  */}
//       <View style={styles.seprator} />

//       {/*  */}

//       {voucher ? (
//         <View style={[styles.flexContainer, styles.starsContainer]}>
//           <Text style={[styles.voucher, { fontSize: 21, flexBasis: "30%" }]}>Vouchers:</Text>
//           <View style={{ flexDirection: "row", flex: 1 }}>
//             {get(loyalityDetail, "Vouchers", "[]").length > 1 ? (
//               <TouchableOpacity style={{ justifyContent: "center" }} onPress={scrollPrev}>
//                 <Image
//                   style={{ height: 15, width: 15, tintColor: "rgb(154,154,154)" }}
//                   source={getIcon("previous")}
//                 />
//               </TouchableOpacity>
//             ) : null}
//             <FlatList
//               ref={flatRef}
//               horizontal
//               // style={{ width: 20 }}
//               contentContainerStyle={{
//                 marginLeft: get(loyalityDetail, "Vouchers", "[]").length == 1 ? 100 : 0,
//               }}
//               // scrollEnabled={false}
//               data={get(loyalityDetail, "Vouchers", "[]")}
//               renderItem={({ item }) => {
//                 return get(item, "Vouchers", "[]").map((e, i) => {
//                   return (
//                     <TouchableOpacity
//                       key={i}
//                       style={{ alignItems: "center" }}
//                       onPress={() => onVoucher(e)}
//                     >
//                       {Platform.OS === "android" && get(selectedVoucher, "Id") === e.Id ? (
//                         <View style={styles.borderContainer} />
//                       ) : null}

//                       <Image
//                         resizeMode="contain"
//                         style={[
//                           styles.voucherIcon,
//                           Platform.OS === "ios"
//                             ? {
//                                 borderWidth: get(selectedVoucher, "Id") === e.Id ? 1 : 0,
//                                 borderRadius: 40,
//                                 borderColor: color.gray,
//                               }
//                             : {},
//                         ]}
//                         source={{ uri: item.Icon }}
//                       />
//                       <Text
//                         style={[
//                           styles.voucherValue,
//                           {
//                             color:
//                               get(selectedVoucher, "Id") === e.Id
//                                 ? color.primaryColor
//                                 : color.white,
//                           },
//                         ]}
//                       >
//                         {formatMoney(e.Value)}
//                       </Text>
//                     </TouchableOpacity>
//                   )
//                 })
//               }}
//               keyExtractor={(_, index) => index.toString()}
//               showsHorizontalScrollIndicator={false}
//               ListEmptyComponent={() => <Text style={styles.emptyVoucher}>No voucher found</Text>}
//             />
//             {get(loyalityDetail, "Vouchers", "[]").length > 1 ? (
//               <TouchableOpacity style={{ justifyContent: "center" }} onPress={scrollNext}>
//                 <Image
//                   style={{ height: 15, width: 15, tintColor: "rgb(154,154,154)" }}
//                   source={getIcon("next")}
//                 />
//               </TouchableOpacity>
//             ) : null}
//           </View>
//         </View>
//       ) : (
//         <>
//           <View style={[styles.flexContainer, styles.starsContainer]}>
//             <Text style={[styles.voucher, { fontSize: 23 }]}>Amount:</Text>
//             <Text style={[styles.voucher, { fontSize: 23 }]}>
//               {formatMoney(get(loyalityDetail, "TotalAmounts", "0,00"))} LBP
//             </Text>
//           </View>

//           <View style={[styles.flexContainer, styles.starsContainer]}>
//             <Text style={[styles.voucher, { fontSize: 23, flexBasis: "54%" }]}>
//               REDEEMABLE AMOUNT:
//             </Text>
//             <View style={styles.amountContainer}>
//               <TextInput
//                 value={amount}
//                 placeholderTextColor={color.white}
//                 placeholder="Enter Amount"
//                 style={styles.inputContainer}
//                 onChangeText={onChangeAmount}
//                 keyboardType={"number-pad"}
//               />
//               {/* <Image style={{ height: 12, width: 12 }} source={getIcon("filledDownArrow")} /> */}
//             </View>
//           </View>
//         </>
//       )}

//       {isHide ? null : (
//         <View style={[styles.flexContainer, styles.starsContainer]}>
//           <Text style={[styles.voucher, { fontSize: 23, flexBasis: "48%" }]}>To</Text>
//           <TouchableOpacity style={styles.amountContainer} onPress={onContact}>
//             <Text
//               numberOfLines={1}
//               style={[
//                 styles.selectText,
//                 {
//                   width: "80%",
//                   textAlign: "center",

//                   fontFamily: "BrushUp",
//                   color: color.white,
//                 },
//               ]}
//             >
//               {get(selectedContact, "displayName")
//                 ? get(selectedContact, "displayName")
//                 : get(selectedContact, "givenName", "Select")}
//             </Text>
//             <Image
//               style={{ height: 12, width: 12, tintColor: color.white }}
//               source={getIcon("filledDownArrow")}
//             />
//           </TouchableOpacity>
//         </View>
//       )}
//     </>
//   )
// }

// export default VoucherCard

// const styles = StyleSheet.create({
//   flexContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   starsContainer: {
//     justifyContent: "space-between",
//     marginTop: 20,
//     paddingHorizontal: 20,
//   },
//   starText: {
//     flexBasis: "45%",
//     fontSize: 25,
//     fontFamily: "BrushUp",
//   },
//   boostContainer: {
//     height: 35,
//     justifyContent: "center",
//     alignItems: "center",
//     width: "50%",
//     backgroundColor: color.primaryColor,
//     borderRadius: 30,
//   },
//   reedemAmount: {
//     fontSize: 27,
//     fontFamily: "BrushUp",
//   },
//   friend: {
//     fontSize: 25,
//     paddingHorizontal: 20,
//     fontFamily: "BrushUp",
//     marginTop: 20,
//     color: color.primary,
//   },
//   voucher: {
//     fontSize: 22,
//     fontFamily: "BrushUp",
//     marginLeft: 10,
//     color: color.white,
//   },
//   amountContainer: {
//     height: 40,
//     justifyContent: "center",
//     alignItems: "center",
//     width: "38%",
//     backgroundColor: color.primaryColor,
//     borderRadius: 30,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   loyaltyText: {
//     fontFamily: fonts.helevetica,
//   },
//   scanBill: {
//     fontSize: 17,
//     fontFamily: fonts.hBold,
//   },
//   myOrder: {
//     fontFamily: fonts.helevetica,
//     fontSize: 16,
//   },
//   selectText: {
//     color: "#000",
//     fontFamily: fonts.hBold,
//     fontSize: 14,
//   },
//   checkBox: {
//     height: 15,
//     width: 15,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#fff",
//   },
//   seprator: {
//     height: 1,
//     width: "100%",
//     backgroundColor: color.whiteHalf,
//   },
//   voucherValue: {
//     fontSize: 12,
//     fontWeight: "800",
//     color: color.white,
//   },
//   voucherIcon: {
//     height: 80,
//     width: 80,
//     marginHorizontal: 15,
//   },
//   inputContainer: {
//     color: color.white,
//     fontSize: 12,
//     width: "80%",
//     textAlign: "center",
//     height: 45,
//     fontFamily: "BrushUp",
//   },
//   borderContainer: {
//     height: 80,
//     width: 80,
//     borderRadius: 40,
//     borderWidth: 1,
//     position: "absolute",
//     borderColor: color.gray,
//   },
//   emptyVoucher: {
//     color: color.white,
//     fontSize: 23,
//     fontFamily: "BrushUp",
//     marginLeft: 15,
//   },
// })
