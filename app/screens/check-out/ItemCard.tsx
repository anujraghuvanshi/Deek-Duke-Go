import React, { Component } from "react"
import { Text, View, StyleSheet, TouchableOpacity, Image } from "react-native"
import FavoriteToggle from "../../components/fav/FavoriteToggle"
import { RNNumberStepper } from "../../components/ASNumberSteper/RNNumberStepper"
import { Menu, MenuOptions, MenuOption, MenuTrigger, renderers } from "react-native-popup-menu"
import { color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import CustomImage from "../../image/CustomImage"
import { increaseItemsToCart, setItemToCustomize, LoyalityDetail } from "../../redux/actions"
import { connect } from "react-redux"
import formatMoney from "../../utils/moneyFormat"
import _ from "lodash"
import { fonts } from "../../theme/fonts"
// import { Item } from "native-base"
// import cart from "../../redux/reducers/cart"

const { Popover } = renderers
interface Props {
  item?: any
  cartIncreaseDecreaseItem?: (itemId: number, qty: number) => void
  onDeleteItem?: (index: number) => void
  onEditItem?: (index: number) => void
  toggleFav?: (itemId: number) => void
  favItems?: any[]
  checkPromo?: () => void

}
var obj = []
class ItemCard extends Component<Props> {
  constructor(props) {
    super(props)
    const {
      item: { item },
      favItems,
    } = this.props
    this.state = {
      isFav: favItems.includes(item.ID),
      isDialogVisible: false,
    }
    // console.log("ITEM CARD ====== =========== =================", props)
  }

  componentDidUpdate(prevProps) {
    const {
      item: { item }, checkPromo
    } = this.props
    if (prevProps.favItems !== this.props.favItems) {
      this.setState({ isFav: this.props.favItems.includes(item.ID) })
    }
    checkPromo
    // this.findPromoCheckPlu()
    // console.log("====== === ====== ===== =======", this.props)
  }

  showDialog(isShow) {
    this.setState({ isDialogVisible: isShow })
  }
  sendInput(inputText) {
    this.showDialog(false)
  }

  ModifyAddOn = addOnArr => {
    var foodCategories = []
    for (var i = 0; i < addOnArr.length; i++) {
      var item = addOnArr[i]
      if (item.item.details && item.item.details.CategoryPrefix) {
        var index = this.findTypeInArray(foodCategories, item.item.details.CategoryPrefix)
        if (index === -1 && item.item.Price !== "0.00") {
          foodCategories.push({ ...item.item.details, addON: [] })
          index = foodCategories.length - 1
        }
        if (item.item.Price !== "0.00") {
          foodCategories[index].addON.push({ item: item.item, qty: item.qty })
        }
      }
    }

    return foodCategories
  }

  findTypeInArray(arr, type) {
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].CategoryPrefix === type) {
        return i
      }
    }
    return -1
  }

  // findPromoCheckPlu() {
  //   const {
  //     item: { item }, PLUCheck
  //   } = this.props
  //   // for (let i = 0; i < item.length; i++) {
  //   if (item.PLU == PLUCheck) {
  //     return obj.push(item)
  //   }
  //   // console.log("{}{}{}{}{}{}{}{}{}{}", item.PLU)
  //   // }
  //   // console.log("+++++++ =+++++++ +++++", PLUCheck, item.PLU)
  // }


  totalPrice = arr => {
    let totalPrice = 0
    if (arr && arr.length) {
      totalPrice = arr.reduce((acc, item) => {
        let price = item.qty * item.item.Price
        acc = acc + price
        return acc
      }, 0)
    }

    return totalPrice
  }

  render() {
    const {
      item: {
        item: { ItemName, Price, DetailsImg, addOnItems, PLU, },
      },
      index,
      item,
      onDeleteItem,
      onEditItem,
      toggleFav,
      favItems,
      Discount,
      PLUCheck
    } = this.props
    //@ts-ignore
    const { isFav, isDialogVisible } = this.state
    let Cart = item.item
    let PRICE = Number(Price)
    let AddON = this.totalPrice(addOnItems)
    let subTotalFormats = PRICE + AddON
    let FILTER = PLUCheck.map((e, i) => {
      Discount.map((j, index) => {
        if (Cart.PLU == e) {
          let subTotalFor = Number(j / 100) * Price
          subTotalFormats = (Cart.Price - subTotalFor) + this.totalPrice(addOnItems)
          console.log("SUBTOTAL FORMAT", subTotalFormats)
        }
      })
    })
    // let qtyy = item.qty
    console.log("ITEM KI QUANTITY ======== ======= ======", subTotalFormats)

    let handleAddons = addOnItems && addOnItems.length ? this.ModifyAddOn(addOnItems) : []
    // console.log("ITEM KI QUANTITY ======== ======= ======", handleAddons)
    // let subTotalFormat = Discount ? Number(Price) + this.totalPrice(addOnItems) : Number(Price) + this.totalPrice(addOnItems)
    return (
      <View style={style.topContainer}>
        <View style={{ padding: 10, flexDirection: "row", flex: 1 }}>
          <FavoriteToggle
            toggleFav={() => {
              this.setState({
                isFav: !isFav,
              })
              toggleFav(item)
            }}
            isSelected={isFav}
            iconStyle={{ height: 25, width: 25 }}
            mainContainerStyle={{ position: "relative", right: 0, top: 8 }}
          />

          <View style={[style.itemContainer]}>
            <Text
              style={[{ color: "#fff", fontSize: 15, flexBasis: "89%", fontFamily: fonts.mBold }]}
            >
              {" "}
              {ItemName}
            </Text>
            <TouchableOpacity style={style.popOverIcon}>
              <MyPopover
                Item={item}
                onEdit={() => {
                  //@ts-ignore
                  this.props.setItemToCustomize(item.item, item.qty)
                  // onEditItem(item.item)
                  onEditItem(index)
                }}
                onDelete={() => {
                  onDeleteItem(index)
                }}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            marginLeft: 50,
            marginTop: -10,
            width: 200,
          }}
        >
          {addOnItems &&
            addOnItems.map((val, key) => {
              return (
                val.item != undefined &&
                val.item.Price == "0.00" && (
                  <Text key={key} style={[style.labelName, { fontSize: 12 }]}>
                    {`${val.item.details && val.item.details.CategoryPrefix
                      ? val.item.details.CategoryPrefix
                      : ""
                      } ${val.item.ModifierName}`}
                    {`${val.qty > 1 ? "(" : ""}`}
                    <Text style={[style.fontFam, { fontSize: 11, color: color.primaryColor }]}>
                      {val.qty > 1 ? `x${val.qty}` : ""}
                    </Text>
                    {`${val.qty > 1 ? ")" : ""}`}
                    {addOnItems.length - 1 == key ? "" : ","}
                  </Text>
                )
              )
            })}
        </View>
        <View style={[style.priceContainer, { paddingRight: 5 }]}>
          <Text style={[style.fontFam, { fontSize: 13, fontWeight: "normal" }]}>
            {formatMoney(Price)} LBP
          </Text>
        </View>

        <View style={{ paddingLeft: 20 }}>
          {handleAddons &&
            handleAddons.map((e, index) => {
              return (
                <View key={index}>
                  <Text style={style.categoryPrefix}>
                    {e.CategoryPrefix ? e.CategoryPrefix : ""}
                  </Text>

                  {e.addON.map((element, i) => (
                    <View key={i} style={style.prefixContainer}>
                      <Text style={style.labelName}>
                        {element.item.ModifierDetails}
                        {element.qty > 1 ? `(x${element.qty})` : ""}
                      </Text>
                      {element.item.Price > "0.00" ? (
                        <Text style={style.price}>
                          {formatMoney(element.qty * element.item.Price)} LBP
                        </Text>
                      ) : null}
                    </View>
                  ))}
                </View>
              )
            })}
        </View>
        <View style={style.seprator} />
        <View style={[style.priceContainer, { paddingTop: 10 }]}>
          <Text style={style.fontFam}>{Discount ? formatMoney(subTotalFormats * item.qty) : formatMoney(subTotalFormats * item.qty)} LBP</Text>
        </View>
        <View style={{ paddingBottom: 20 }}>
          <RNNumberStepper
            minValue={1}
            // onDeleteItem = {item.qty}
            value={item.qty}
            autoRepeat={false}
            stepValue={1}
            leftButonContinerAddationStyle={{
              borderColor: color.primary,
              borderWidth: 1,
              borderRadious: 5,
              marginRight: 4,
              width: "27%",
            }}
            cornorRadius={5}
            rightButonContinerAddationStyle={{
              borderColor: color.primary,
              borderWidth: 1,
              borderRadious: 5,
              marginLeft: 4,
              width: "27%",
            }}
            additionalStyleForContainer={{ paddingLeft: 10 }}
            centerTextAddationalStyle={{
              borderWidth: 1,
              borderColor: color.primaryColor,
              borderRadius: 4,
              height: 29,
            }}
            onChange={async (nValue, oValue) => {
              //@ts-ignore
              this.props.increaseItemsToCart({
                type: "INCREASE_ITEM_TO_CART",
                payload: { itemID: index, itemValue: nValue },
              })
            }}
            width={130}
            height={30}
            buttonsTextColor={color.primaryColor}
            labelTextColor={color.primaryColor}
            labelBackgroundColor={color.black}
            buttonsBackgroundColor={color.black}
            borderWidth={0}
          />
        </View>
        <View style={style.imageContainer}>
          <CustomImage
            resizeMode={"cover"}
            style={{ height: 60, width: 140 }}
            source={{ uri: DetailsImg }}
          />
        </View>
      </View>
    )
  }
}
interface PopoverProps {
  onEdit?: () => void
  onDelete?: () => void
}
const MyPopover = (props: PopoverProps) => {
  const { onDelete, onEdit, Item } = props
  console.log("ITEMS CATAGORY ===== ===== =====", Item.item)
  return (
    <Menu
      renderer={Popover}
      rendererProps={{ preferredPlacement: "bottom" }}
      style={{ backgroundColor: color.black }}
    >
      <MenuTrigger>
        <Image style={{ width: 18, height: 18 }} source={getIcon("dropdown")}></Image>
      </MenuTrigger>

      <MenuOptions
        style={{
          backgroundColor: color.black,
          padding: 20,
          height: 90,
        }}
      >
        {Item.item.Modifiers !== undefined && Item.item.Modifiers.length > 0 ?

          <MenuOption onSelect={onEdit}>
            <Text style={[style.fontFam, { color: color.white }]}>Edit this item</Text>
          </MenuOption> : null
        }
        <MenuOption onSelect={onDelete}>
          <Text style={[style.fontFam, { color: color.white }]}>Delete this item</Text>
        </MenuOption>

      </MenuOptions>
    </Menu>
  )
}

const style = StyleSheet.create({
  topContainer: {
    borderBottomWidth: 4,
    borderColor: color.gray50,
  },
  fontFam: {
    fontFamily: "Helvetica",
    fontWeight: "bold",
    color: color.white,
  },
  itemContainer: {
    flexDirection: "row",
    width: "50%",
    paddingLeft: 10,
    alignItems: "center",
    alignContent: "space-between",
    justifyContent: "space-between",
  },

  priceContainer: {
    flexDirection: "row",
    width: "50%",
    alignItems: "center",
    justifyContent: "flex-end",
    marginLeft: 32,
  },
  borderBottom: {
    borderWidth: 2,
    borderBottomColor: color.white,
  },
  imageContainer: {
    position: "absolute",
    right: 0,
    paddingRight: 10,
    paddingTop: 10,
  },
  popOverIcon: {
    borderWidth: 1,
    borderColor: color.gray50,
    padding: 2,
    borderRadius: 3,
  },
  categoryPrefix: {
    color: "white",
    fontFamily: fonts.mSemiBold,
    fontSize: 12,
  },
  prefixContainer: {
    flexDirection: "row",
    width: "50%",
    justifyContent: "space-between",
    paddingLeft: 8,
  },
  labelName: {
    color: "white",
    flexBasis: "60%",
    fontFamily: fonts.mLight,
    fontSize: 12,
  },
  price: {
    flexBasis: "48%",
    color: "white",
    alignSelf: "flex-end",
    textAlign: "right",
    fontFamily: fonts.mLight,
    fontSize: 12,
  },
  seprator: {
    height: 2,
    backgroundColor: color.white,
    width: "55%",
    marginLeft: 18,
    marginTop: 10,
  },
})
const mapStateToProps = (state, ownProps) => {
  return {
    state,
  }
}
export default connect(mapStateToProps, { increaseItemsToCart, setItemToCustomize, LoyalityDetail })(ItemCard)
