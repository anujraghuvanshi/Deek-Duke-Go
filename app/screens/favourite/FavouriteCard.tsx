import React, { Component } from "react"
import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native"
import { color } from "../../theme"
import formatMoney from "../../utils/moneyFormat"
import { fonts } from "../../theme/fonts"
interface Props {
  favouriteItem: any
  itemModifier: any
  onAddToOrder?: () => void
  onDelete?: () => void
}
export default class FavouriteCard extends Component<Props> {
  render() {
    const { favouriteItem, onDelete, onAddToOrder, itemModifier } = this.props
    let modifierPrice = 0
    return (
      <View style={{ padding: 10, borderColor: "rgba(128,128,128,0.5)", borderBottomWidth: 5 }}>
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ width: "68%" }}>
            <View style={{ borderBottomWidth: 1, borderBottomColor: color.white }}>
              <View style={style.itemContainerTop}>
                <Text style={{ color: color.white, fontFamily: fonts.hBold, fontSize: 15 }}>
                  {favouriteItem.ItemName}{" "}
                </Text>
                <Text
                  style={{ color: color.white, fontFamily: fonts.hBold, fontSize: 14 }}
                >{`${formatMoney(favouriteItem.Price)} LBP`}</Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    flex: 1,
                    marginBottom: 5,
                  }}
                >
                  {itemModifier && itemModifier.length
                    ? itemModifier.map((val, key) => {
                        modifierPrice +=
                          Number(val.qty) * Number(val.Price ? val.Price : val.item.Price)
                        return (
                          <Text
                            key={key}
                            style={{ color: color.white, fontSize: 12, fontFamily: fonts.mRegular }}
                          >
                            {val.label ? val.label : val.item.ModifierName}
                            {val.qty > 1 ? `(x${val.qty})` : ""}
                            {itemModifier.length - 1 == key ? "" : ","}
                          </Text>
                        )
                      })
                    : null}
                </View>
              </View>
            </View>
            <View
              style={[
                style.priceTotalContaner,
                {
                  justifyContent: "flex-end",
                  flexDirection: "column",
                },
              ]}
            >
              {modifierPrice > 0 ? (
                <Text
                  style={{
                    color: color.white,
                    fontFamily: fonts.hBold,
                    fontSize: 13,
                    marginLeft: 20,
                  }}
                >
                  {modifierPrice > 0 && `${formatMoney(modifierPrice)} LBP`}
                </Text>
              ) : null}

              <Text style={{ color: color.white, fontFamily: fonts.hBold, fontSize: 13 }}>
                {formatMoney(Number(favouriteItem.Price) + Number(modifierPrice))} LBP
              </Text>
            </View>
            {/* <View style={style.qtyContainer}>
          <TextInput style={{ color: color.primaryColor, paddingLeft: 5 }} value={"1"} />
        </View> */}
          </View>

          <Image style={{ width: "30%", height: 60 }} source={{ uri: favouriteItem.LargeImg }} />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingTop: 20,
          }}
        >
          <TouchableOpacity
            onPress={onAddToOrder}
            style={[style.buttonStyle, { paddingHorizontal: 0 }]}
          >
            <Text style={style.buttonText}>ADD TO ORDER</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onDelete} style={style.buttonStyle}>
            <Text style={[style.buttonText, { paddingHorizontal: 55 }]}>DELETE</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }
}
const style = StyleSheet.create({
  itemContainerTop: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",

    paddingBottom: 5,
    paddingTop: 20,
  },
  priceTotalContaner: {
    justifyContent: "flex-end",
    flex: 1,
    flexDirection: "row",
    width: "100%",
    // alignItems: "center",
    paddingTop: 5,
    alignItems: "flex-end",
  },
  qtyContainer: {
    width: 50,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: color.primaryColor,
    padding: 2,
    borderRadius: 3,
  },
  buttonStyle: {
    height: 22,
    borderColor: color.primaryColor,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "48%",
  },
  buttonText: {
    color: color.primaryColor,
    // padding: 20
    paddingHorizontal: 20,
    fontSize: 12,
  },
})
