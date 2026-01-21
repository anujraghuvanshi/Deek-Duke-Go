import React, { Component } from "react"
import { View, ScrollView } from "react-native"
import FoodCardMenuItem from "../../FoodCardMenuItem"
import AddToCart from "../../../../components/modals/AddToCart"
import EmptyCard from "../../../../components/empty/EmptyCard"
import {
  setItemToCustomize,
  addItemToCart,
  deFavItem,
  addToFav,
  getItemFav,
} from "../../../../redux/actions"
import { connect } from "react-redux"
// import { Wallpaper } from "../../../../components"

interface Props {
  navigation: any
  showDetails?: (itemImage: string) => void
  addToCart?: (item: any, qty: number) => void
  isFav?: boolean
  favItems?: string[]
  tabItems?: any
  //addToFav?: (itemToFav: any) => void
  showFav?: boolean
}

class Combination extends Component<Props> {
  constructor(props: Props) {
    super(props)
    this.state = {
      isAddToCartVisiable: false,
      itemToCustomize: {},
      isItemCustmizable: false,
      showQucikOrder: false,
      quickOrder: false
    }
    // console.log("ITEM TO CUSOMIZE", this.state.itemToCustomize)

  }

  componentDidUpdate(prevProps) {
    if (prevProps.state.menu.favItems !== this.props.state.menu.favItems) {
      this.setState({ roughKey: 0 })
    }
  }
  toggleModal = () => {
    //@ts-ignore
    const { isAddToCartVisiable, itemToCustomize } = this.state
    this.setState({ isAddToCartVisiable: !isAddToCartVisiable })
  }
  render() {
    const { navigation, showDetails, addToCart, tabItems, showFav } = this.props

    //@ts-ignore
    const { favItems, favItemsWithData } = this.props.state.menu
    //@ts-ignore
    const { isAddToCartVisiable, isItemCustmizable } = this.state
    return (
      <View style={{}}>
        <ScrollView removeClippedSubviews={true}>
          {tabItems.length > 0 ? (
            tabItems.map((val, index) => {
              return (
                <FoodCardMenuItem
                  showFav={showFav}
                  isFav={(favItems && favItems.includes(val.ID)) || [].includes(val.ID)}
                  addToFav={itemToFav => {
                    if (favItems.includes(itemToFav.ID)) {
                      let obj = favItemsWithData.find(e => e.item_id == itemToFav.ID)
                      if (obj && obj.id) {
                        this.props.deFavItem({ id: obj.id, item_id: itemToFav.ID })
                      }
                    } else {
                      this.props.addToFav({ item: itemToFav, qty: 1 })
                    }
                  }}
                  onFoodClick={() => {
                    navigation.navigate("Tab")
                  }}
                  showDetails={() => showDetails(val.LargeImg, val.ItemName)}
                  onAddToMyOrder={(itemDetails: any) => {
                    /*set item to edit in redux store*/
                    //@ts-ignore
                    const { dispatch } = this.props
                    /* dispatching action to store to set item to customize*/
                    //@ts-ignore
                    this.props.setItemToCustomize(itemDetails, 1)
                    //@ts-ignore
                    this.setState({
                      itemToCustomize: itemDetails,
                      isItemCustmizable: itemDetails.Modifiers.length > 0,
                      showQucikOrder: itemDetails.showQucikOrder == 0,
                      quickOrder: itemDetails.QuickOrder == "1"
                    })

                    this.toggleModal()
                  }}
                  navigation={navigation}
                  itemInfo={val}
                  key={index}
                  showAddToCart={true}
                />
              )
            })
          ) : (
              /*if no item in  category*/
              <EmptyCard message={"No Items Found"} />
            )}
        </ScrollView>

        <AddToCart
          showQucikOrder
          showCustmizeOrder={isItemCustmizable}
          onQuickOrderClick={async (qty: number) => {
            //@ts-ignore
            const { itemToCustomize } = this.state
            addToCart(itemToCustomize, qty)
            this.toggleModal()
          }}
          onCustomizeOrder={() => {
            //@ts-ignore
            const { itemToCustomize } = this.state
            this.toggleModal()
            navigation.navigate("CustomizeItem", { itemToCustomize: itemToCustomize })
          }}
          closeModal={this.toggleModal}
          isVisible={isAddToCartVisiable}
          quickOrder={this.state.quickOrder}
        />
      </View>
    )
  }
}
const mapStateToProps = (state, ownProps) => {
  return {
    state,
  }
}
export default connect(mapStateToProps, {
  addItemToCart,
  setItemToCustomize,
  deFavItem,
  addToFav,
  getItemFav,
})(React.memo(Combination))
