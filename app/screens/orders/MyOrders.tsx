import React, { useEffect, useState } from "react"
import {
  View,
  ViewStyle,
  StyleSheet,
  Platform,
  FlatList,
  RefreshControl,
  BackHandler,
  Alert,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import OrderCard from "./OrderCard"
import { useSelector, useDispatch } from "react-redux"
import EmptyCard from "../../components/empty/EmptyCard"
import OrderHistoryModal from "../../components/OrderHistoryModal"
import { addItemToCart, loadOrders, CancelOrder } from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import DeviceInfo from "react-native-device-info"
import { analyticEvents } from "../../utils"

let hasNotch = DeviceInfo.hasNotch()
export interface MyOrdersProps extends NavigationInjectedProps<{}> {}

const MyOrders: React.FunctionComponent<MyOrdersProps> = props => {
  let dispatch = useDispatch()
  const Time = useSelector(state => state)
  const orders = useSelector(state => state.orders.allOrders)
  const [selectedItem, setSelectedItem] = useState(null)
  const [visible, setVisible] = useState(false)
  const newOrderDetails = useSelector(state => state.orders.newOrderDetails)
  const interval = useSelector(state => state.orders.intervalValue)
  const loading = useSelector(state => state.orders.isLoading)
  const allMenuItems = useSelector(state => state.menu.menuItemByCategory)
  const [onRefresh, setOnRefresh] = useState(false)

  useEffect(() => {
    dispatch(loadOrders())
    console.log("PROPS MY ORDER", props)
  }, [])
  console.log("ITERVAL", interval, Time)
  const onItemPress = item => {
    setVisible(true)
    setSelectedItem(item)
  }
  function handleBackButtonClick() {
    if (props?.route?.params?.Id === "2") {
      props.navigation.navigate("Home")
      return true
    } else if (props?.route?.params?.Id === "10") {
      props.navigation.goBack()
      return true
    }
  }
  useEffect(() => {
    BackHandler.addEventListener("hardwareBackPress", handleBackButtonClick)
    return () => {
      BackHandler.removeEventListener("hardwareBackPress", handleBackButtonClick)
    }
  }, [])
  const orderAgain = selectedItem => {
    let tempArr = [...selectedItem.Items.filter(e => e.OpenItem != "1")]
    console.log("TempArray<>><><><><><><>< 000", tempArr)
    let indexArray = []

    tempArr.map(e => {
      if (e.MenuType === "1" && e.ItemId !== "0") {
        indexArray.push(e)
        console.log("TempArray<>><><><><><><><MAP<><><><<", e)
      }
    })

    let finalArr = []
    indexArray.map((e, i) => {
      let obj = { ...e }
      let startIndex = tempArr.findIndex(e => e.ID === indexArray[i].ID)
      let secondIndex = -1
      if (indexArray.length > i + 1) {
        secondIndex = tempArr.findIndex(e => e.ID === indexArray[i + 1].ID)
      }

      if (startIndex >= 0 && secondIndex > startIndex) {
        let newData = tempArr.slice(startIndex + 1, secondIndex)

        if (newData && newData.length) {
          obj["addOn"] = newData
        }
        finalArr.push(obj)
      } else if (startIndex == 0 || startIndex) {
        let newData = tempArr.slice(startIndex + 1)
        if (newData && newData.length) {
          obj["addOn"] = newData
        }
        finalArr.push(obj)
      } else {
        finalArr.push(obj)
      }
    })

    allMenuItems.forEach(element => {
      finalArr.map(e => {
        if (element.PLU === e.PLU) {
          e.Modifiers = element.Modifiers
        }
      })
    })

    let allItems = finalArr.map(
      e =>
        e.Modifiers &&
        e.Modifiers.map(element => {
          element.details.items.map(item => {
            item.detailId = element.details.ID
          })
          return element.details.items
        }),
    )

    let merged = [].concat.apply([], allItems)
    merged = [].concat.apply([], merged)

    merged.forEach(element => {
      finalArr.map(e => {
        if (e.addOn && e.addOn.length) {
          e.addOn.map(item => {
            if (element.PLU === item.PLU) {
              item["RowId"] = element.RowId
              item["detailId"] = element.detailId
            }
          })
        }
      })
    })

    finalArr.map(e => {
      let obj = {
        item: { ...e },
        qty: Number(e.Quantity),
      }

      obj.item["ID"] = e.ItemId
      // obj.item["Price"] = e.UnitPrice
      obj.item["Price"] = e.UpdatedPrice
      if (e.addOn && e.addOn.length) {
        e.addOn.map(element => {
          let tempObj = {
            item: { ...element },
            qty: Number(element.Quantity),
          }
          tempObj.item["ID"] = element.ItemId
          // tempObj.item["Price"] = element.UnitPrice
          tempObj.item["Price"] = element.UpdatedPrice
          tempObj.item["ModifierName"] = element.ItemName
          tempObj.item["ModifierDetails"] = element.ItemName
          tempObj.item["details"] = {
            ItemId: element.ItemId,
            CategoryPrefix: element.Prefix,
            ID: element.detailId,
          }
          tempObj.item["RowId"] = element.RowId

          if (obj.item.addOnItems) {
            obj.item["addOnItems"] = [tempObj, ...obj.item.addOnItems]
          } else {
            obj.item["addOnItems"] = [tempObj]
          }
        })
      }
      
      dispatch(addItemToCart(obj))
      analyticEvents("fb_mobile_add_to_cart")

      props.navigation.navigate("CheckOut")
    })
  }

  const onCancelOrder = orderId => {
    dispatch(CancelOrder({ orderId }))
  }

  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        // onLeftPress={() => {
        //   props.navigation.goBack()
        // }}
        headerText={"My Orders"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />

      <Loading isLoadings={loading} />

      <FlatList
        style={{ backgroundColor: color.blackHalf, position: "relative" }}
        data={orders}
        refreshControl={
          <RefreshControl
            refreshing={onRefresh}
            onRefresh={() => {
              setOnRefresh(true)
              dispatch(loadOrders())
              setTimeout(() => {
                setOnRefresh(false)
              }, 1000)
            }}
          />
        }
        renderItem={({ item, index }) => (
          <OrderCard
            orderDetails={item}
            key={index}
            recentOrderId={newOrderDetails.OrderId}
            onItemPress={onItemPress}
            orderAgain={orderAgain}
            cancelOrder={onCancelOrder}
            timeInterval={interval}
          />
        )}
        ListEmptyComponent={() => <EmptyCard message={"No order found"} />}
        keyExtractor={(_, index) => index.toString()}
      />

      {visible && (
        <OrderHistoryModal
          visible={visible}
          item={selectedItem}
          onClose={() => setVisible(false)}
          againOrder={orderAgain}
        />
      )}
    </View>
  )
}

export default React.memo(MyOrders)

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}

const style = StyleSheet.create({
  header: {
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
})
