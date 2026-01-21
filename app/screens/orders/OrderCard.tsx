import React, { Component } from "react"
import { Text, View, Image, TouchableOpacity, StyleSheet, AppState } from "react-native"
import { color } from "../../theme"
import formatMoney from "../../utils/moneyFormat"
import _ from "lodash"
import { fonts } from "../../theme/fonts"
import moment from "moment"
// import { useDispatch } from "react-redux"
// import { PromoCode, PromoText } from "../../redux/actions"
// var intervalId

interface Props {
  orderDetails: any
  onItemPress: any
  orderAgain: any
  recentOrderId: any
  cancelOrder: any
  timeInterval: number
}

export default class OrderCard extends Component<Props> {
  // constructor(props: Props) {
  //   super(props)
  //   this.state = {
  //     appState: AppState.currentState
  //   }
  //   // console.log("ITEM TO CUSOMIZE", this.state.itemToCustomize)
  // }
  // componentDidMount() {
  //   var dt = new Date()
  //   var n = dt.getSeconds()
  //   intervalId = setInterval(() => {
  //     n
  //   }, 1000);
  //   return () => clearInterval(intervalId);

  //   // console.log("GET SECONDS ===== ===== =====", n)
  // }
  render() {
    // console.log("APP STATE ==== ==== ==== ", AppState)
    const {
      orderDetails,
      onItemPress,
      orderAgain,
      recentOrderId,
      cancelOrder,
      timeInterval,
    } = this.props
    // console.log("ORDER DETAILS", orderDetails)
    // const dispatch = useDispatch()
    console.log("TIME INTERVAL === ==== =====", timeInterval)

    const Icon = orderDetails.StatusIcon !== null ? orderDetails.StatusIcon : ""

    return (
      <TouchableOpacity
        onPress={() => onItemPress(orderDetails)}
        activeOpacity={0.7}
        style={{ borderColor: "rgba(128,128,128,0.4)", borderBottomWidth: 3.5, paddingBottom: 10 }}
      >
        <View style={style.detailContainer}>
          <View style={{ height: 60, width: 60, marginLeft: 5 }}>
            <Image
              resizeMode="contain"
              style={{ width: "90%", height: "100%" }}
              source={{ uri: Icon }}
            />
          </View>
          <View
            style={{
              paddingLeft: 10,
              flex: 1,
            }}
          >
            <Text style={[style.textStyle, { color: color.primary, fontFamily: fonts.hLight }]}>
              {orderDetails.Status}{" "}
            </Text>
            <Text style={[style.textStyle, { fontFamily: fonts.mBold, fontSize: 16 }]}>
              Order #{orderDetails.OrderId}
            </Text>

            {orderDetails.ScheduleTime === "0000-00-00 00:00:00" ? (
              <Text style={style.textStyle}>
                Order date: {moment(orderDetails.OrderDate).format("MM/DD/YYYY")}{" "}
                {moment(orderDetails.OrderDate).format("LT")}
              </Text>
            ) : (
                <Text style={style.textStyle}>
                  Order date: {moment(orderDetails.ScheduleTime).format("MM/DD/YYYY")}{" "}
                  {moment(orderDetails.ScheduleTime).format("LT")}
                </Text>
              )}

            <View
              style={{
                marginTop: 10,
                borderBottomWidth: 1,
                borderBottomColor: color.white,
                paddingBottom: 5,
              }}
            >
              {orderDetails.Items.map((val, key) => {
                if (val.MenuType == "1" && val.OpenItem != "1") {
                  return (
                    <View key={key} style={style.menuContainer}>
                      <Text style={[style.textStyle, { flexBasis: "65%" }]}>
                        {val.ItemName} {parseInt(val.Quantity) > 1 ? `(x${val.Quantity})` : ""}
                      </Text>
                      <Text style={[style.textStyle]}>{formatMoney(val.GrossPrice)} LBP</Text>
                    </View>
                  )
                }
              })}
            </View>
          </View>
        </View>
        <View style={style.container}>
          <Text style={style.textStyle}>{formatMoney(orderDetails.GrossAmount)} LBP</Text>
        </View>

        {timeInterval && recentOrderId == orderDetails.OrderId ? (
          <Text
            style={{ color: color.white, marginLeft: 20, fontFamily: fonts.mRegular, fontSize: 16 }}
          >
            00:{timeInterval.toString().length == 1 ? `0${timeInterval}` : timeInterval}

          </Text>
        ) : null}

        <View
          style={{
            flexDirection: "row",
            justifyContent:
              timeInterval && recentOrderId == orderDetails.OrderId ? "space-between" : "flex-end",
            marginTop: 25,
            paddingHorizontal: 10,
          }}
        >
          {timeInterval && recentOrderId == orderDetails.OrderId ? (
            <TouchableOpacity
              style={[style.button, { borderColor: color.error }]}
              onPress={() => {
                cancelOrder(orderDetails.OrderId)
                //   dispatch(
                //     PromoText({ data: '' }),
                //     // PromoCode('')

                //     // PromoCode({})
                //     // sendAmount({ TotalAmount: totalAmount })
                //   )
              }
              }
            >
              <Text style={{ color: color.error }}>Cancel Order</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity style={style.button} onPress={() => orderAgain(orderDetails)}>
            <Text style={{ color: color.primaryColor }}>Order it Again</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    )
  }
}
const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingRight: 20,
  },
  detailContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: 10,
  },
  button: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    paddingHorizontal: 40,
    height: 30,
    justifyContent: "center",
    borderRadius: 2,
  },
  textStyle: {
    color: color.white,
    fontFamily: fonts.mRegular,
  },
  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
})
