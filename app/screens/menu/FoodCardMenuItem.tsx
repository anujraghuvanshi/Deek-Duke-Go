import React, { Component, useEffect } from "react"
import { Text, View, TextStyle, TouchableOpacity, StyleSheet, Dimensions, } from "react-native"
import { color } from "../../theme"
import FavoriteToggle from "../../components/fav/FavoriteToggle"
import CustomImage from "../../image/CustomImage"
import PriceFormat from "../../components/text/PriceFormat"
// import AsyncStorage from "@react-native-community/async-storage"

const { width } = Dimensions.get("window")

interface Props {
  itemInfo: any
  onFoodClick: () => void
  navigation: any
  showAddToCart?: boolean
  onAddToMyOrder?: (itemDetail: any) => void
  showDetails?: () => void
  isFav?: boolean
  addToFav?: (itemToFav: any) => void
  showFav?: boolean
}
export default class FoodCardMenuItem extends Component<Props> {
  render() {
    const {
      itemInfo: { Details, Label, ItemName, DetailsImg, Price },
    } = this.props
    const {
      onFoodClick,
      showDetails,
      showAddToCart,
      onAddToMyOrder,
      itemInfo,
      addToFav,
      showFav,
      isFav,
      // key
    } = this.props
    //@ts-ignore
    // const { isFav } = this.state
    // console.log("item INFO ==== ====== ======= ", itemInfo)

    return (
      <TouchableOpacity
        activeOpacity={1}
        style={showAddToCart ? style.mainCard : {}}
        onPress={showAddToCart ? showDetails : onFoodClick}
      >
        <CustomImage
          resizeMode={"cover"}
          source={{
            uri: DetailsImg,
          }}
          style={{ width: width, height: 150 }}
        />

        {!showAddToCart && <Text style={titleTextStyle}>{Label}</Text>}
        <View style={style.addToCartContaner}>
          {showAddToCart && (
            <>
              <Text style={style.title}>{ItemName}</Text>
              <PriceFormat style={style.price} price={Price} />
            </>
          )}
        </View>
        {showAddToCart && (
          <>
            <Text style={style.desc}>{Details}</Text>
            <View style={style.addToCartButtonContainer}>
              <TouchableOpacity
                onPress={() => {
                  onAddToMyOrder(itemInfo)
                  // AsyncStorage.removeItem("CartItems")

                }}
                style={style.addToCartButton}
              >
                <Text style={style.addToCartButtonText}>ADD TO MY ORDER</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        {showFav && (
          <FavoriteToggle
            toggleFav={() => {
              addToFav(itemInfo)
              this.setState({
                isFav: !isFav,
              })
            }}
            mainContainerStyle={{ right: 30 }}
            isSelected={isFav}
          />
        )}
      </TouchableOpacity>
    )
  }
}

const titleTextStyle: TextStyle = {
  position: "absolute",
  color: "#fff",
  padding: 20,
  fontSize: 30,
  fontFamily: "BrushUp",
  width: "50%",
}
const style = StyleSheet.create({
  addToCartContaner: {
    backgroundColor: "#000",
    justifyContent: "space-between",
    flexDirection: "row",
    padding: 5,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontFamily: "BrushUp",
    color: color.white,
  },
  price: {
    paddingRight: 10,
    fontSize: 12,
    color: color.white,
  },
  desc: {
    padding: 5,
    paddingRight: 10,
    fontSize: 12,
    color: color.white,
  },
  addToCartButtonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingTop: 5,
  },
  addToCartButton: {
    borderWidth: 1,
    borderColor: color.primaryColor,
    marginRight: 15,
  },
  addToCartButtonText: {
    padding: 7,
    paddingRight: 20,
    paddingLeft: 20,
    fontSize: 12,
    color: color.primaryColor,
  },
  mainCard: {
    borderColor: color.gray,
    borderBottomWidth: 0.25,
    paddingBottom: 5,
    marginBottom: 10,
  },
})
