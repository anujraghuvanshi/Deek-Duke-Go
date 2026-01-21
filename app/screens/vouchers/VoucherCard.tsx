import React, { Component } from "react"
import { Text, View, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native"
import { color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import formatMoney from "../../utils/moneyFormat"
interface Props {
  voucherItem: any
}
export default class VoucherCard extends Component<Props> {
  render() {
    const { voucherItem } = this.props
    console.log("VOUCHER CARD ==== =====", voucherItem)
    return (
      <View
        style={{
          backgroundColor: color.black,
          borderColor: "rgba(128,128,128,0.4)",
          borderBottomWidth: 1,
          paddingBottom: 10,
        }}
      >
        <View style={style.detailContainer}>
          <View style={{ height: 120, width: 120 }}>
            <Image
              resizeMode={"contain"}
              style={{ width: "100%", height: "100%" }}
              source={getIcon("voucher")}
            />
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text numberOfLines={1} style={[style.textStyle, { fontSize: 16, paddingTop: 6 }]}>
                {voucherItem.Coupon}
              </Text>
            </View>
          </View>
          <View
            style={{
              paddingLeft: 10,
              flex: 1,
            }}
          >
            <Text style={[style.textStyle, { fontSize: 20, fontFamily: "BrushUp" }]}>
              {voucherItem.Category}
            </Text>
            <View style={style.pTB}>
              <Text style={[style.textStyle, { fontSize: 16 }]}>
                Voucher for {`${formatMoney(voucherItem.Value)} LBP`}
              </Text>
            </View>
            <View style={[style.pTB, { paddingBottom: 10 }]}>
              <Text style={[style.textStyle, { color: color.primaryColor, fontSize: 12 }]}>
                Redeem before
              </Text>
            </View>
            <Text style={[style.textStyle, { color: color.primaryColor }]}>
              {voucherItem.ExpiryDate}
            </Text>
          </View>
        </View>
      </View>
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
    //  height: 100,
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
  textStyle: { color: color.white },
  pTB: { paddingTop: 20, paddingBottom: 20 },
})
