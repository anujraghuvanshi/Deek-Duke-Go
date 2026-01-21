import React, { useState, useMemo, useEffect } from "react"
import { View, TouchableOpacity, StyleSheet, Platform, TextInput, KeyboardAvoidingView } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { useSelector, useDispatch } from "react-redux"
import { ScrollView, State } from "react-native-gesture-handler"
import ItemCard from "./ItemCard"
import { deleteItemFromCart, emptyCart, addToFav, deFavItem, PromoCode, PromoText, setSpecialInstruction } from "../../redux/actions"
import { cartIncreaseDecreaseItem } from "../../components/utils/CartSetter"
import HeaderTop from "../../components/header/HeaderTop"
import formatMoney from "../../utils/moneyFormat"
import { fonts } from "../../theme/fonts"
import DeviceInfo from "react-native-device-info"
import _ from "lodash"
import BottomButton from "../../components/button/BottomButton"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import Loading from "../../components/loading/Loading"
// import { number } from "mobx-state-tree/dist/internal"
// import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import PopUpModal from "../../components/PopUpModal"

let hasNotch = DeviceInfo.hasNotch()

export interface CheckOutProps extends NavigationInjectedProps<{}> { }
var DiscountPrice
var objj = []
var newArray = []
var PromoItemDis
const CheckOut: React.FunctionComponent<CheckOutProps> = props => {
  const goBack = React.useMemo(() => () => props.navigation.goBack(null), [props.navigation])
  const cartItems = useSelector(state => state.cart.cartItems)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const favItems = useSelector(state => state.menu.favItems)
  const favItemsWithData = useSelector(state => state.menu.favItemsWithData)
  const [favitemWithDataLocal, setFavitemWithDataLocal] = useState(favItemsWithData)
  const settings = useSelector(state => state.settings)
  const [code, setCode] = useState('')
  const allData = useSelector(state => state.loyality.promoText)
  const loyalityPart = useSelector(state => state.loyality)
  const isLoading = useSelector(state => state.loyality.isLoading)
  const [totalAmount, setTotalAmount] = useState('')
  const [discount, setDiscount] = useState('')
  let deliveryCharges = settings.ExtraCharge.DeliveryCharge || 0
  const overview = useSelector(state => state)
  const [isPopup, setPopup] = useState(false)
  const [popupMessage, setPopupMessage] = useState("")
  const [promoLabels, setPromoLabels] = useState('')
  const dispatch = useDispatch()
  const [promoCheck, setPromoCheck] = useState(false)
  const favToggleDecider = (item: any) => {
    let result = { add: true, deletAbleId: null }
    favitemWithDataLocal.map((val, index) => {
      if (val.item_id == item.item.ID) {
        result.add = false
        result.deletAbleId = val.id
      }
    })

    return result
  }
  // console.log("CARTITEM<><>", cartItems)

  // console.log("ALL DATA<><>", overview)
  useMemo(() => {
    setFavitemWithDataLocal(favItemsWithData)
  }, [favItemsWithData])

  useEffect(() => {
    newArray = []
    let DiscountType = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountType) : ''
    let DiscountValue = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountValue) : ''
    console.log("DISCOUNNT VALUE", DiscountValue)
    if (loyalityPart.promoText.code == "") {
      setDiscount('')
      setCode('')
    }
    else if (DiscountType == "amount" && handleSubTotal() < Number(DiscountValue)) {
      console.log("ALERT MESSAGE ===== ====== =====", DiscountType == "amount", handleSubTotal() < DiscountValue)
      setPopup(true)
      setPopupMessage(
        `Discount value cannot be greater than total amount`,
      )
      setDiscount('')
      setCode('')
      dispatch(
        PromoText({})
      )
    }
    else if (allData.data !== undefined && allData.data.length) {
      console.log("ALL DATA", allData.Data, allData.Data.PromoItems)

      if (allData.Data !== undefined && allData.Data.PromoItems.length) {
        for (let i = 0; i < allData.Data.PromoItems.length; i++) {
          let ResPLU = allData.Data.PromoItems[i].PLU
          let discount = allData.Data.PromoItems[i].DiscountValue
          console.log("HIIIII", ResPLU)
          for (let j = 0; j < cartItems.length; j++) {
            let CartPLU = cartItems[j].item.PLU
            console.log("CART PLU", CartPLU)
            let total = cartItems[j].item.Price * cartItems[j].qty
            console.log("TOTAL", total)
            let dis = Number(discount / 100) * total
            if (ResPLU == CartPLU) {
              if (newArray.length == allData.Data.PromoItems.length) {
                newArray = []
                newArray.push(dis)
              } else {
                newArray.push(dis)
              }
              console.log("DISCOUNT", dis)
            }
          }
        }
      }
      else if (allData.Data !== undefined && allData.Data.PromoCheck[0].DiscountType == "amount") {
        console.log("PROMO AMOUNT", allData.Data)
        for (let i = 0; i < allData.Data.PromoCheck.length; i++) {
          let discounts = allData.Data.PromoCheck[i].DiscountValue
          console.log("DISCOUNTS", discounts)
          let total = handleSubTotal() - Number(discounts)
          console.log("TOTAL", total)
          if (newArray.length == allData.Data.PromoCheck.length) {
            newArray = []
            newArray.push(total)
          } else {
            newArray.push(total)
          }
        }
      }
      else {
        console.log("PROMO BY CHECK")
        for (let i = 0; i < allData.Data.PromoCheck.length; i++) {
          let discounts = allData.Data.PromoCheck[i].DiscountValue
          console.log("DISCOUNTS", discounts)
          let total = Number(discounts / 100) * handleSubTotal()
          console.log("TOTAL", total)
          if (newArray.length == allData.Data.PromoCheck.length) {
            newArray = []
            newArray.push(total)
          } else {
            newArray.push(total)
          }
          // setDiscount(total.toString())
        }
      }
    }
    // setDiscount(DiscountedAmount)

    let sum = _.sum(newArray)
    let Dis = handleSubTotal() - sum
    setTotalAmount(handleSubTotal())

    setDiscount(Dis.toString())
    setPromoCheck(sum ? true : false)


    // sumArray(promoCheck)

  }, [allData, cartItems])

  const handleSubTotal = () => {
    return _.sumBy(cartItems, x => {
      let addOnItem = _.sumBy(x.item.addOnItems, y => y.item.Price * y.qty)
      return x.qty * (Number(x.item.Price) + addOnItem)
    })

  }

  // }
  // const handleSubTotal = () => {
  //   return _.sumBy(cartItems, x => {
  //     let addOnItem = _.sumBy(x.item.addOnItems, y => y.item.Price * y.qty)
  //     return !discount ? x.qty * (Number(x.item.Price) + addOnItem) : x.qty * (Number(x.item.Price) + addOnItem) - Number(discount) < 0 ? Number(0) : x.qty * (Number(x.item.Price) + addOnItem) - Number(discount)
  //   })
  // }
  const CheckPromoData = () => {
    let DiscountType = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountType) : ''
    let DiscountValue = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountValue) : ''
    let Reason = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.Reason) : ''

    if (DiscountType == "amount" && handleSubTotal() < DiscountValue) {
      console.log("ALERT MESSAGE ===== ====== =====", DiscountType == "amount", handleSubTotal() < DiscountValue)
      setPopup(true)
      setPopupMessage(
        `Discount value cannot be greater than total amount`,
      )
      setDiscount('')
      setCode('')
      dispatch(
        PromoText({})
      )
    }
  }


  const _promoCode = () => {
    if (code === "") {
      AlertHelper.show("error", "ERROR", "Please Enter Promo Code")
      setDiscount('')
      dispatch(
        PromoText({})
      )
    }
    else {
      dispatch(
        PromoCode({ code: code, totalAmount: totalAmount, handleSubTotal: handleSubTotal() })
      )
    }

  }
  let label
  let DiscountPer = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountValue) : ''
  let amountType = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountType) : ''
  let DiscountVal = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map(e => e.DiscountValue) : ''
  let ReasonItem = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map((e, i) => { e.Reason }) : ''
  let promoLabel = typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map((e, i) => {
    label = e.PromoLabel
  }) : ''
  console.log("LABEL=== ===== ======", label)
  // console.log("LABEL === === =====", e.PromoLabel) }) : ''
  let obj = []
  typeof allData.data !== 'undefined' && allData.data.length > 0 ? allData.data.map((e) => {
    obj.push(e.PLU)
    // console.log("PUSH PLU", e.PLU)
  }
  ) : ''
  console.log("OBJ", obj, "DISCOUNT", discount)


  // console.log("PROMO CEHCK ==== ==== ====", newArray, sum);
  console.log("TOTAL ==== ==== ====== ", handleSubTotal() - Number(discount))

  return (
    <View style={{ flex: 1, backgroundColor: color.black50 }}>
      <Wallpaper />

      <HeaderTop
        onBackIconPress={() => {
          goBack()
          newArray = []
          dispatch(
            PromoText({ data: '' })
            // PromoCode({})
            // sendAmount({ TotalAmount: totalAmount })
          )

        }}
        onRightIconPress={() => {
          props.navigation.navigate("Menu")
        }}
        centerText={"ORDER"}
        showLeft={true}
        showCenter={true}
        showRightIcon={true}
        showLogoOnLeft={true}
      />
      {/* {loading ? <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          zIndex: Platform.OS === 'android' ? 500 : 200
        }}
      >
        <ActivityIndicator size="large" color="#fff" />
      </View>
        : null} */}
      <View
        style={{ flex: 1, justifyContent: "space-between", backgroundColor: "rgba(0,0,0,0.2)" }}
      >
        <Loading isLoadings={isLoading} />

        <ScrollView>
          {cartItems.map((val, index) => {

            // allData.data.map((Datas, k) => {

            return (
              <ItemCard
                index={index}
                favItems={favItems}
                toggleFav={async itemId => {
                  /*toggling the Fav item*/

                  const decision = favToggleDecider(itemId)
                  if (decision.add) {
                    dispatch(addToFav(itemId))
                  } else {
                    dispatch(deFavItem({ id: decision.deletAbleId, item_id: itemId.item.ID }))
                  }
                }}
                onEditItem={async index => {
                  /*editing item*/
                  props.navigation.navigate("CustomizeItem", { index })
                }}
                onDeleteItem={async index => {
                  dispatch(deleteItemFromCart(index))
                  /*removing item from cart and redirting if there is not item left*/
                  //await cartDeleteItem(itemId)

                  //@ts-ignore
                  // setOrderItems(JSON.parse(JSON.parse(await getOrderItems())))
                  //@ts-ignore
                  if (cartItems.length < 2) {
                    props.navigation.navigate("Home")
                  }
                }}
                cartIncreaseDecreaseItem={
                  /*chnaging the value of the item by if*/
                  cartIncreaseDecreaseItem
                }
                item={val}
                key={index}
                checkPromo={CheckPromoData()}
                PLUCheck={obj}
                Discount={DiscountVal}
              // PromoItem={promoCheck}

              />
            )
            // })

          }).reverse()}

          <View style={style.buttonContainer}>
            <TouchableOpacity
              onPress={async () => {
                dispatch(emptyCart())
                props.navigation.navigate("Home")
                dispatch(
                  PromoText({ data: '' })
                  // PromoCode({})
                  // sendAmount({ TotalAmount: totalAmount })
                )
              }}
              style={[style.buttonStyle, { borderColor: "red" }]}
            >
              <Text style={[style.fontFam, { fontSize: 13, color: "red", paddingHorizontal: 0 }]}>
                DELETE THIS ORDER
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        {/* <View> */}
        <KeyboardAvoidingView contentContainerStyle={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
        >
          <View style={[style.buttonContainer, style.totalContainerStyle]}>
            <Text style={style.fontFam}>Subtotal</Text>
            <Text style={style.fontFam}>{formatMoney(handleSubTotal())} LBP</Text>
          </View>
          {!promoCheck ?
            <View style={[style.buttonContainer, style.totalContainerStyle]}>
              <TextInput
                value={code}
                underlineColorAndroid="transparent"
                placeholderTextColor="rgb(122,121,116)"
                placeholder="ENTER Promo Code"
                style={style.inputContainer}
                autoCorrect={false}
                // autoCapitalize='characters'
                onChangeText={(text) => {
                  setCode(text)
                }}
                keyboardType={'default'}
              />
              <TouchableOpacity
                onPress={() => {
                  _promoCode()
                }

                }
                style={{ alignItems: 'center', justifyContent: "center", right: 0, backgroundColor: color.primaryColor, height: 30, width: 90, borderColor: color.primaryColor }}>
                <Text style={[style.fontFam, { color: '#000' }]}>Apply</Text>
              </TouchableOpacity>
            </View> :

            <View style={[style.buttonContainer, style.totalContainerStyle]}>
              <Text style={[style.fontFam, { color: '#fff', fontSize: 20 }]}>{label}</Text>
              {/* <TextInput
              value={code}
              underlineColorAndroid="transparent"
              placeholderTextColor="rgb(122,121,116)"
              placeholder="ENTER Promo Code"
              style={style.inputContainer}
              autoCorrect={false}
              onChangeText={(text) => {
                setCode(text)

              }}
              keyboardType={'default'}
            /> */}
              <View
                // onPress={() => _promoCode()}
                style={{ alignItems: 'center', justifyContent: "center", right: 0, height: 20, width: 90, borderColor: color.primaryColor }}>
                <Text style={[style.fontFam, { color: '#FFF', fontSize: amountType == "amount" ? 15 : 20, }]}>{amountType == "amount" ? `-${Number(DiscountPer)} LBP` : `-${Number(DiscountPer[0])}%`}</Text>
              </View>
            </View>
          }
          <View style={[style.buttonContainer, style.totalContainerStyle]}>
            <Text style={style.fontFam}>Delivery charge</Text>
            <Text style={style.fontFam}>{formatMoney(deliveryCharges)} LBP</Text>
          </View>
          <View
            style={[
              style.buttonContainer,
              style.totalContainerStyle,
              { height: Platform.OS === "ios" && hasNotch ? 65 : 30 },
            ]}
          >
            <Text style={style.fontFam}>TOTAL</Text>
            <Text style={style.fontFam}>
              {console.log("DISCOUNT++++++++ ========", ReasonItem, discount, formatMoney(Number(deliveryCharges) + (handleSubTotal() - Number(discount))))}
              {/* {console.log("DISCOUNT++++++++ ========", amountType == "amount" ?
                  formatMoney((handleSubTotal() - discount) + Number(deliveryCharges)) :
                  plu == "Promo Item" ? formatMoney(PromoItemDis) : formatMoney(handleSubTotal()))} LBP  */}

              {/* {amountType == "amount" ?
                  formatMoney((handleSubTotal() - Number(discount)) + Number(deliveryCharges)) :
                  plu ? formatMoney((handleSubTotal() - Number(promoCheck)) + Number(deliveryCharges)) : */}

              {amountType == 'amount' ? formatMoney(Number(deliveryCharges) + (handleSubTotal() - Number(discount))) : formatMoney(Number(deliveryCharges) + Number(discount))} LBP
          </Text>
          </View>

          <BottomButton
            onPress={() => {
              props.navigation.navigate(!isLoggedIn ? "Login" : "Address", { Discount: discount })
              dispatch(setSpecialInstruction())
            }}
            label={"CHECKOUT"}
          />

          {/* <TouchableOpacity
            onPress={() => {
              props.navigation.navigate(isLoggedIn ? "Address" : "Login")
            }}
            style={style.checkoutButton}
            >
            <Text style={[style.fontFam, { color: color.black, fontWeight: "bold" }]}>
            CHECKOUT
            </Text>
          </TouchableOpacity> */}
        </KeyboardAvoidingView>
        {/* </View> */}
        <PopUpModal
          isVisible={isPopup}
          message={popupMessage}
          onClose={() => {
            setPopup(false)
            setPopupMessage("")
          }}
        />
      </View>
    </View>
  )
}

export default React.memo(CheckOut)

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[6],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  priceContainer: {
    flexDirection: "row",
    width: "72%",
    alignItems: "center",
    justifyContent: "flex-end",
    marginLeft: 32,
  },
  itemContainer: {
    flexDirection: "row",
    width: "75%",
    paddingLeft: 10,
    alignItems: "center",
    alignContent: "space-between",
    justifyContent: "space-between",
  },
  borderBottom: {
    borderWidth: 2,
    borderBottomColor: color.white,
  },
  buttonStyle: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    height: 22,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 3,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 4,
    borderColor: color.gray50,
    padding: 10,
  },
  totalContainerStyle: {
    borderTopWidth: 0,
    borderBottomWidth: 0,
    padding: 0,
    marginTop: 10,
    paddingLeft: 10,
    paddingRight: 10,
  },
  checkoutContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: color.primaryColor,
    zIndex: 1,
    padding: 10,
    alignItems: "center",
  },
  fontFam: { fontFamily: fonts.mSemiBold },
  container: {
    padding: 10,
    flexDirection: "column",
    justifyContent: "space-between",
    backgroundColor: color.black,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backdrop: {},
  menuOptions: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: color.black,
  },
  menuTrigger: {
    padding: 5,
    backgroundColor: color.black,
  },
  triggerText: {
    fontSize: 20,
    backgroundColor: color.black,
  },
  contentText: {
    fontSize: 18,
  },
  checkoutButton: {
    height: 35,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hasNotch && Platform.OS === "ios" ? 37 : 0,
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
    // marginLeft: 5,
    height: 35,

  },
})
