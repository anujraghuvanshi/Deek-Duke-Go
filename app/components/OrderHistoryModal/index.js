import React, { useEffect, useState } from "react"
import { Modal, StyleSheet, View, TouchableOpacity, Text, Image, ScrollView } from "react-native"
import { color } from "../../theme"
import { fonts } from "../../theme/fonts"
import formatMoney from "../../utils/moneyFormat"
import getIcon from "../../components/utils/getIcon"
import moment from "moment"
import get from "lodash.get"

const OrderHistoryModal = ({ visible, onClose, item, againOrder }) => {
  const [subTotal, setSubTotal] = useState(0)

  useEffect(() => {
    let amount = item.GrossAmount - item.DeliveryCharge || 0
    setSubTotal(amount)
  }, [])

  const getAddressType = value => {
    switch (value) {
      case "48":
        return "Home 1"
      case "51":
        return "Home 2"
      case "54":
        return "Business"
      default:
        return ""
    }
  }

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.container}>
        <View 
          style={styles.innerContainer}
        >
          <TouchableOpacity
            onPress={onClose}
            style={styles.closeIcon}
            hitSlop={{ top: 20, right: 20, left: 20, bottom: 20 }}
          >
            <Image style={{ height: 20, width: 20 }} source={getIcon("close")} />
          </TouchableOpacity>

          {/* Order Item ID  */}
          <View style={styles.topContainer}>
            <View style={styles.orderIdConatiner}>
              <Text style={styles.orderID}>Order #{item.OrderId}</Text>

              {item.ScheduleTime === "0000-00-00 00:00:00" ? (
                <Text style={styles.orderDate}>
                  Order date: {moment(item.OrderDate).format("MM/DD/YYYY")}{" "}
                  {moment(item.OrderDate).format("LT")}
                </Text>
              ) : (
                <Text style={styles.orderDate}>
                  Order date: {moment(item.ScheduleTime).format("MM/DD/YYYY")}{" "}
                  {moment(item.ScheduleTime).format("LT")}
                </Text>
              )}

              {/* <Text style={styles.orderDate}>
                Order date: {moment(item.OrderDate).format("MM/DD/YYYY")}{" "}
                {moment(item.OrderDate).format("LT")}
              </Text> */}
            </View>
          </View>

          <View style={styles.seprator} />
          <ScrollView
            style={{ flex: 1, width: "100%" }}
            contentContainerStyle={[styles.topContainer, { marginTop: 0, paddingVertical: 10 }]}
          >
            {item.Items.map((e, i) => {
              if (e.OpenItem != "1")
                return (
                  <View key={i} style={styles.menuContainer}>
                    <Text
                      style={
                        e.MenuType == "1"
                          ? [styles.mainItem, { flexBasis: "65%" }]
                          : [styles.modifier, { flexBasis: "60%" }]
                      }
                    >
                      {e.ItemName}
                      {e.Quantity > 1 ? `(x${e.Quantity})` : ""}
                    </Text>

                    {e.GrossPrice !== "0.00" ? (
                      <Text style={e.MenuType == "1" ? styles.mainItem : styles.modifier}>
                        {formatMoney(e.GrossPrice)} LBP
                      </Text>
                    ) : null}
                  </View>
                )
            })}

            <View style={styles.seprator} />

            <View style={{paddingVertical: 10}}>
              <View style={styles.subTotalContainer}>
                <Text style={styles.mainItem}>Subtotal</Text>
                <Text style={styles.mainItem}>{formatMoney(subTotal)} LBP</Text>
              </View>

              <View style={styles.subTotalContainer}>
                <Text style={styles.mainItem}>Delivery Charge</Text>
                <Text style={styles.mainItem}>{formatMoney(item.DeliveryCharge || 0)} LBP</Text>
              </View>

              <View style={styles.subTotalContainer}>
                <Text style={styles.mainItem}>TOTAL</Text>
                <Text style={styles.mainItem}>{formatMoney(item.GrossAmount)} LBP</Text>
              </View>

              {/* </View> */}

              {item.Payments && 
                <View>
                  <Text style={[styles.mainItem, {textDecorationLine: 'underline'}]}>{"\n"}Payment mode(s) -</Text>
                  {item.Payments.map((e, i, arr) => (
                    <View style={styles.subTotalContainer}>
                      <Text key={i} style={styles.mainItem} >
                        {e.PaymentLabel}
                      </Text>
                      <Text key={i} style={styles.mainItem} >
                        {formatMoney(e.PaymentAmount)} LBP
                      </Text>
                    </View>
                  ))}
                </View>
              }
              
            </View>


            <View style={[styles.seprator, { marginTop: 0, marginBottom: 5 }]} />

            <View style={{paddingVertical: 10}}>
              {
                item.Status && 
                <View style={styles.subTotalContainer}>
                  <Text style={styles.mainItem}>Status</Text>
                  <Text style={styles.mainItem}>{capitalizeFirstLetter(item.Status)}</Text>
                </View>
              }
              
              {
                item.OrderType && 
                <View style={styles.subTotalContainer}>
                  <Text style={styles.mainItem}>Order Type</Text>
                  <Text style={styles.mainItem}>{capitalizeFirstLetter(item.OrderType)}</Text>
                </View>
              }

              { item.DeliveryTime && 
                <View style={styles.subTotalContainer}>
                  <Text style={styles.mainItem}>Delivery Time</Text>
                  <Text style={styles.mainItem}>
                    {moment(item.DeliveryTime).format("LT")}
                  </Text>
                </View>
              }

              { item.Promo && item.Promo.length > 0 && 
                <View style={styles.subTotalContainer}>
                  <Text style={styles.mainItem}>Promo Discount </Text>
                  <Text style={styles.mainItem}>
                    {formatMoney(item.Promo[0].DiscountValue || 0)} LBP
                  </Text>
                </View>
              }
            </View>

            <View style={[styles.seprator, { marginTop: 0, marginBottom: 5 }]} />

            <Text style={styles.deleiveredStyle}>Delivered to:</Text>
            {getAddressType(item.AddressType) ? (
              <Text style={styles.mainItem}>{getAddressType(item.AddressType)}</Text>
            ) : null}
            <Text style={styles.mainItem}>
              {item.Apartment}, {item.Line1}, {item.City}, {item.Province}
            </Text>
          </ScrollView>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              againOrder(item)
              onClose()
            }}
          >
            <Text style={{ color: color.primaryColor }}>Order it Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}
export default OrderHistoryModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "rgba(0,0,0,0.9)",
  },
  innerContainer: {
    height: "75%",
    backgroundColor: color.black,
    alignItems: "center",
    width: "90%",
    alignSelf: "center",
    borderRadius: 5,
    justifyContent: "space-between",
    paddingVertical: 15,
    borderColor: color.gray50,
    borderWidth: 1,
  },
  orderIdConatiner: {
    justifyContent: "center",
    alignItems: "center",
  },
  orderID: {
    color: color.white,
    fontFamily: fonts.hBold,
    fontSize: 20,
  },
  orderDate: {
    color: color.white,
    fontFamily: fonts.mRegular,
    fontSize: 15,
    marginTop: 1,
  },
  seprator: {
    width: "100%",
    marginTop: 20,
    backgroundColor: color.gray,
    height: 1,
  },
  button: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    paddingHorizontal: 40,
    height: 30,
    justifyContent: "center",
    borderRadius: 2,
  },
  topContainer: {
    width: "100%",
    paddingHorizontal: 15,
    marginTop: 10,
  },
  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  mainItem: {
    color: color.white,
    fontFamily: fonts.mBold,
    fontSize: 16,
    marginTop: 2,
  },
  modifier: {
    color: color.white,
    fontSize: 12,
    fontFamily: fonts.mRegular,
    marginLeft: 15,
  },
  price: {
    fontFamily: fonts.mSemiBold,
    color: color.white,
    fontSize: 14,
  },
  subTotalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  deleiveredStyle: {
    fontSize: 16,
    color: color.white,
    fontFamily: fonts.hBold,
  },
  closeIcon: {
    position: "absolute",
    right: 5,
    top: 10,
    height: 30,
    width: 30,
  },
})
