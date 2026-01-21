import React, { Component } from "react"
import { Text, View, TextStyle, TouchableOpacity, StyleSheet, Dimensions } from "react-native"
import { color } from "../../theme"
import FavoriteToggle from "../../components/fav/FavoriteToggle"
import CustomImage from "../../image/CustomImage"

const { width } = Dimensions.get("window")

interface Props {
  data: any
  onFoodClick: any
  navigation: any
  showAddToCart?: boolean
  onAddToMyOrder?: (itemDetail: any) => void
  showDetails?: () => void
  isFav?: boolean
  showFav?: boolean
  itemIndex: number
}
export default class FoodCard extends Component<Props> {
  constructor(props: Props) {
    const { isFav } = props
    super(props)
    this.state = {
      isFav: isFav,
    }
  }

  render() {
    const {
      data: { ID, Label, MenuLabel, URL, price },
    } = this.props
    const {
      onFoodClick,
      navigation,
      showDetails,
      showAddToCart,
      onAddToMyOrder,
      showFav,
      itemIndex,
    } = this.props

    //@ts-ignore
    const { isFav } = this.state

    return (
      <TouchableOpacity
        activeOpacity={1}
        style={showAddToCart ? style.mainCard : {}}
        onPress={() => {
          showAddToCart ? showDetails() : onFoodClick(itemIndex)
        }}
      >
        <CustomImage
          resizeMode={"cover"}
          source={{ uri: URL }}
          style={{ width: width, height: 150 }}
        />

        {!showAddToCart && <Text style={titleTextStyle}>{Label}</Text>}
        <View style={style.addToCartContaner}>
          {showAddToCart && (
            <React.Fragment>
              <Text style={style.title}>{MenuLabel}</Text>
              <Text style={style.price}>{price} LBP</Text>
            </React.Fragment>
          )}
        </View>
        {showAddToCart && (
          <React.Fragment>
            <Text style={style.desc}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry's standard dummy text ever since the 1500s
            </Text>
            <View style={style.addToCartButtonContainer}>
              <TouchableOpacity
                onPress={async () => {
                  onAddToMyOrder({
                    id: Date.now(), //genrating a dummy unique id
                    title: name,
                    image: image,
                    price: price,
                    isFav: false,
                    qty: 1,
                  })
                }}
                style={style.addToCartButton}
              >
                <Text style={style.addToCartButtonText}>ADD TO MY ORDER</Text>
              </TouchableOpacity>
            </View>
          </React.Fragment>
        )}
        {showFav && (
          <FavoriteToggle
            toggleFav={() => {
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
  width: "60%",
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
