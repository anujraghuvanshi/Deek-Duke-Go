import React, { Component } from "react"
import { Text, View, StyleSheet, Image } from "react-native"
import RadioButtonCustom from "../../components/radio/ACheckBox"
import { color } from "../../theme"
import CollapsibleList from "react-native-collapsible-list"
import getIcon from "../../components/utils/getIcon"
import SelectQuantity from "../../components/modals/SelectQuantity"
import { toggleAddToItem } from "../../redux/actions"
import { connect } from "react-redux"

interface Props {
  label?: string
  simpleRadioButton?: boolean
  data?: any
  preveiousAddOns?: any[]
  parentItemId?: number
  selectAddOn?: (addOnItem: any, qty: number) => void
  maxQty?: number
  selectedModifierDetails?: any
  /* oldSelectedQty?: number */
}
class Accordian extends Component<Props> {
  constructor(props) {
    super(props)
    /* const { oldSelectedQty } = this.props */

    this.state = {
      selectedIndex: [],
      selectedQty: /* oldSelectedQty ? oldSelectedQty :  */ 1,
      targetIndex: -1,
      isVisible: false,
      selectedAddOn: {},
      isOpen: false,
    }
  }
  toggleSelection = (index, forceRemove = false) => {
    //@ts-ignore
    const { selectedIndex } = this.state

    /*element exist before, removing then*/
    if (selectedIndex.includes(index) || forceRemove) {
      let newArray = selectedIndex.filter((item, indexX) => {
        if (item !== index) {
          return item
        }
      })
      this.setState({
        /* deseleting the item*/
        selectedIndex: newArray,
      })
    } else {
      /* adding the item*/
      this.setState({
        selectedIndex: [...selectedIndex, index],
      })
    }
  }

  render() {
    const {
      label,
      simpleRadioButton,
      data,
      selectAddOn,
      maxQty,
      selectedModifierDetails,
    } = this.props
    const { preveiousAddOns } = this.props
    //@ts-ignore
    const { selectedQty, selectedIndex, isVisible, targetIndex, selectedAddOn, isOpen } = this.state
    const newArrayOfObj = data.map(({ ModifierDetails: label, ID: value, ...rest }) => ({
      label,
      value,
      ...rest,
    }))

    const previousAddOnSelectedQty = (selectedItemId: number) => {
      const { selectedModifierDetails } = this.props
      let qty = 0
      selectedModifierDetails.filter(itemData => {
        if (itemData.RowId == selectedItemId) {
          qty = itemData.qty
        }
      })
      return qty
    }

    return (
      <View>
        <CollapsibleList
          numberOfVisibleItems={0}
          onToggle={() => {
            this.setState({
              isOpen: !isOpen,
            })
          }}
          buttonPosition={"top"}
          wrapperStyle={style.wrapperCollapsibleList}
          buttonContent={
            <View
              style={{
                backgroundColor: "#303030" /* color.darkGray */,

                padding: 15,
                flexDirection: "row",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
              <Image
                resizeMode={"contain"}
                style={{ height: 18, width: 18 }}
                source={getIcon(isOpen ? "arrowUp" : "downGray")}
              />
              <Text
                style={{
                  paddingHorizontal: 20,
                  color: color.white,
                  fontFamily: "Helvetica",
                  fontWeight: "700",
                }}
              >
                {label}
              </Text>
            </View>
          }
        >
          <View style={{ padding: 10 }}>
            <RadioButtonCustom
              showXInstead={label === "Remove"}
              isSimple={simpleRadioButton}
              buttonsArray={newArrayOfObj}
              onPress={(selectedItem, index) => {
                this.setState(
                  {
                    selectedAddOn: selectedItem,
                  },
                  () => {
                    //@ts-ignore
                    simpleRadioButton && selectAddOn(this.state.selectedAddOn, 1)
                  },
                )
                /*dispacth action to bind add on item with parant item*/

                if (!simpleRadioButton) {
                  this.setState({
                    targetIndex: selectedItem.RowId,
                    isVisible: !isVisible,
                  })
                } else {
                  this.toggleSelection(selectedItem.RowId)
                }
              }}
              selectedQunatity={selectedQty}
              selectedIndex={[...selectedIndex, ...preveiousAddOns]}
            />
          </View>
        </CollapsibleList>

        <SelectQuantity
          maxQty={maxQty}
          onDonePress={qty => {
            this.toggleSelection(targetIndex, qty < 1)
            selectAddOn(selectedAddOn, qty < 1 ? selectedQty : qty)
            this.setState({
              isVisible: !isVisible,
            })
          }}
          onCancelPress={() => {
            this.toggleSelection(targetIndex, true)
            this.setState({
              isVisible: !isVisible,
            })
          }}
          isVisible={isVisible}
        />
      </View>
    )
  }
}

const style = StyleSheet.create({
  bottomPriceContainer: {
    position: "absolute",
    bottom: 36.5,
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
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  collapsibleItem: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#CCC",
    padding: 10,
  },
})

export default React.memo(Accordian)
