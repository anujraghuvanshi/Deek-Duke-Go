import React, { useState, useMemo, useEffect } from "react"
import { View, StyleSheet, Platform } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { ScrollView } from "react-native-gesture-handler"
import BottomButton from "../../components/button/BottomButton"
import { useSelector, useDispatch } from "react-redux"
import DeviceInfo from "react-native-device-info"
import CustomImage from "../../image/CustomImage"
import PriceFormat from "../../components/text/PriceFormat"
import { addItemToCart, setItemToCustomize, customItem } from "../../redux/actions"
import AAcordian from "./AAcordian"
import _ from "lodash"
// import AsyncStorage from "@react-native-community/async-storage"

let hasNotch = DeviceInfo.hasNotch()

export interface CustomizeItemProps extends NavigationInjectedProps<{}> {
  itemDetails?: any
}
var stringify = require('json-stringify-safe');
// #pragma mark - CALayerDelegate
// - (void)displayLayer:(CALayer *)layer
// {
//   if (_currentFrame) {
//     layer.contentsScale = self.animatedImageScale;
//     layer.contents = (__bridge id)_currentFrame.CGImage;
//   } else {
//     [super displayLayer:layer];
//   }
// }

//@ts-ignore
export const CustomizeItem: React.FunctionComponent<CustomizeItemProps> = props => {
  const itemToCustomize = useSelector(state => state.menu.itemToCustomize)
  const customizeItemQuantity = useSelector(state => state.menu.customizeItemQuantity)
  const cartdata = useSelector(state => state.cart.cartItems)
  const cartCount = useSelector(state => state.cart.cartCount)
  const [modifiersDetail, setModifiersDetail] = useState({})
  const [preveiousAddOns, setPreveiousAddOns] = useState([])
  const dispatch = useDispatch()
  const [addOnItems, setAddOnItems] = useState([])
  const { route } = props

  if (!itemToCustomize) {
    return false
  }

  useEffect(() => {
    console.log("USE EFFECT<><><>><<>><<>")
    if (itemToCustomize) {
      if (itemToCustomize.addOnItems && itemToCustomize.addOnItems.length) {
        setAddOnItems(itemToCustomize.addOnItems)
      }
    }
  }, [])

  const previousSelectedAddOns = () => {
    for (let val in cartdata) {
      if (cartdata[val].item && cartdata[val].item.addOnItems) {
        let data = cartdata[val].item.addOnItems
        for (let item in data) {
          setModifiersDetail(data)
          setPreveiousAddOns(oldarray => [...oldarray, data[item].RowId])
        }
      }
    }
  }

  useMemo(() => {
    previousSelectedAddOns()
  }, [cartdata, itemToCustomize])

  const { LargeImg, Details, ItemName } = itemToCustomize

  const addToOrder = async () => {
    const customIndex = _.get(route.params, "index", null)

    let obj = {
      ...itemToCustomize,
    }

    obj.addOnItems = addOnItems
    // obj.circularRef = obj;
    // obj.list = [obj, obj]
    //console.log("OBJECT<><><><>", obj)
    console.log("OBJECT", obj, null, 2)

    if (customIndex == 0 || customIndex) {
      let data = { item: obj, qty: customizeItemQuantity }
      dispatch(customItem(data, customIndex))
    } else {
      await dispatch(addItemToCart({ item: obj, qty: customizeItemQuantity }))
      // await AsyncStorage.setItem("customizeItem",JSON.parse(JSON.stringify(object)))
    }

    dispatch(setItemToCustomize({}))
    props.navigation.goBack()
  }

  const handleAddOnPrice = () => {
    let totalPrice = 0,
      addOnPrice = 0

    addOnPrice = addOnItems.reduce((acc, item) => {
      const price = item.qty * item.item.Price
      acc = acc + price
      return acc
    }, 0)

    totalPrice = Number(itemToCustomize.Price) + addOnPrice

    return totalPrice
  }

  // console.log("itemToCustomize.Modifiers", itemToCustomize.Modifiers)

  return (
    <View style={{ flex: 1 }}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        leftIcon={"bullet"}
        style={style.header}
        showBackIcon={true}
        showOrder={true}
        onOrderPress={() => {
          props.navigation.goBack()
        }}
        showLogoImage={true}
        orderAmount={cartCount}
        titleStyle={{ fontSize: 27 }}
      />
      <ScrollView
        automaticallyAdjustContentInsets={false}
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <CustomImage style={{ height: 200 }} source={{ uri: LargeImg }} />
        <View style={{ paddingTop: 10 }}>
          <Text style={{ fontSize: 20, paddingLeft: 10, fontFamily: "BrushUp" }}>{ItemName}</Text>
          <Text style={[style.fontFam, { fontWeight: "bold", paddingBottom: 10, paddingLeft: 10 }]}>
            {Details}
          </Text>
          {useInitialRender() ? null : (
            <View>
              <AAcordian
                getSelectedAddOns={addOns => {
                  setAddOnItems(addOns)
                }}
                totalPriceCounter={(price: number, plus: boolean) => { }}
                selectedAddOns={itemToCustomize.addOnItems || []}
                modifiers={itemToCustomize.Modifiers}
                route={route}
              />
            </View>
          )}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
      <View style={style.bottomPriceContainer}>
        <PriceFormat
          price={handleAddOnPrice()}
          style={[style.fontFam, { color: color.white, fontWeight: "400" }]}
        />
      </View>

      <BottomButton onPress={addToOrder} label={"ADD TO  ORDER"} />
    </View>
  )
}

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: Platform.OS === "ios" ? 90 : 60,
    backgroundColor: color.black,
    paddingBottom: 10,
  },
  fontFam: { fontFamily: "Helvetica" },
  accordianContainer: {
    alignItems: "center",
    justifyContent: "flex-start",
    flexDirection: "row",
    backgroundColor: "rgba(52, 52, 52, 1)",
    padding: 5,
    paddingVertical: 15,
  },
  bottomPriceContainer: {
    height: 30,
    width: "100%",
    backgroundColor: "rgba(52, 52, 52, 1)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  wrapperCollapsibleList: {
    flex: 1,
    marginTop: 20,
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  collapsibleItem: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#CCC",
    padding: 10,
  },
})

export const useInitialRender = (): boolean => {
  const [isInitialRender, setIsInitialRender] = useState(false)

  if (!isInitialRender) {
    setTimeout(() => setIsInitialRender(true), 1)
    return true
  }
  return false
}
