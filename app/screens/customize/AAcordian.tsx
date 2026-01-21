import React, { Component } from "react"
import { View, Alert } from "react-native"
import AModifier from "./AModifier"
import ACheckBox from "../../components/radio/ACheckBox"
import SelectQuantity from "../../components/modals/SelectQuantity"
import AnimatedList from "../../components/AnimateList"
import _ from "lodash"

interface Props {
  modifiers?: any
  totalPriceCounter?: (price: number, action: boolean) => void
  getSelectedAddOns?: (addOns: any) => void
  selectedAddOns?: any
  route: any
}

export default class AAcordian extends Component<Props> {
  constructor(props) {
    super(props)
    this.state = {
      selectedIndex: props.selectedAddOns,
      selectedQty: /* oldSelectedQty ? oldSelectedQty :  */ 1,
      selectedItem: 1,
      targetIndex: -1,
      isVisible: false,
      selectedAddOn: {},
      isOpen: true,
      maxQty: 0,
      selectedModifier: {},
      modifierIndex: 0,
    }
  }

  componentDidMount() {
    const { modifiers, getSelectedAddOns, route } = this.props
    const customIndex = _.get(route.params, "index", null)

    if (customIndex === null) {
      if (modifiers && modifiers.length) {
        let tempArr = []
        // console.log("modifiers", modifiers)
        modifiers.map(e => {
          if (e.details && e.details.items && e.details.items.length) {
            e.details.items.map(item => (item.details = e.details))
            tempArr.push(...e.details.items)
          }
        })

        // console.log("tempArr>>>", tempArr)
        if (tempArr.length) {
          let defaultArr = []
          tempArr.forEach(element => {
            if (element.IsDefault === "yes") {
              let obj = {
                item: element,
                qty: 1,
              }
              defaultArr.push(obj)
            }
          })

          // console.log(55, defaultArr)

          getSelectedAddOns([...defaultArr])
          this.setState({ selectedIndex: [...defaultArr] })
        }
      }
    }
  }

  toggleAddOn = (item: any, qty: number | 1, index: number, forceRemove = false) => {
    //@ts-ignore
    const { selectedIndex } = this.state
    const { totalPriceCounter, getSelectedAddOns, modifiers } = this.props

    if (this.isExist(item.RowId) || forceRemove) {
      const tmpItems = selectedIndex.filter(itemId => {
        if (itemId.item.RowId === item.RowId) {
          //removing price from item
          totalPriceCounter(Number(item.Price) * itemId.qty, false)
        }
        return itemId.item.RowId != item.RowId
      })

      getSelectedAddOns([...tmpItems])
      this.setState({
        selectedIndex: [...tmpItems],
      })
    } else {
      // let limit = selectedIndex.filter(e => {
      //   if (e.item.modifierIndex === index) {
      //     return e
      //   }
      // })

      let limitArr = selectedIndex.filter(e => e.item.details.ID === modifiers[index].details.ID)
      limitArr = [...limitArr, { item: item, qty: qty }]
      // console.log("limit>>>", limit)

      let quantityLimit = limitArr.reduce((acc, item) => acc + item.qty, 0)

      if (
        modifiers[index].details.MaxQuantity == "0" ||
        // limit.length < modifiers[index].details.MaxQuantity
        quantityLimit <= modifiers[index].details.MaxQuantity
      ) {
        totalPriceCounter(Number(item.Price) * qty, true)
        getSelectedAddOns([...selectedIndex, { item: item, qty: qty }])
        this.setState({
          selectedIndex: [...selectedIndex, { item: item, qty: qty }],
        })
      } else {
        Alert.alert(
          "Limit Reached",
          "You can not select more items in this group",
          [{ text: "OK", onPress: () => console.log("OK Pressed") }],
          { cancelable: false },
        )
      }
    }
  }

  quantityAddOn = (item: any, qty: number, index: number) => {
    //@ts-ignore
    const { selectedIndex } = this.state
    const { totalPriceCounter, getSelectedAddOns, modifiers } = this.props

    if (qty === 0 && this.isExist(item.RowId)) {
      const tmpItems = selectedIndex.filter(itemId => {
        if (itemId.item.RowId === item.RowId) {
          console.log("Step 3>>>>>>>")

          //removing price from item
          totalPriceCounter(Number(item.Price) * itemId.qty, false)
        }
        return itemId.item.RowId != item.RowId
      })
      console.log("Step 4>>>>>>>")

      getSelectedAddOns([...tmpItems])
      this.setState({
        selectedIndex: [...tmpItems],
      })
    } else {
      // let limit = selectedIndex.filter(e => {
      //   if (e.item.modifierIndex === index) {
      //     return e
      //   }
      // })
      let indexArr = Array.from(selectedIndex)

      let limitArr = indexArr.filter(e => e.item.details.ID === modifiers[index].details.ID)

      // console.log("isExist>>>>>", limitArr, this.isExist(item.RowId))
      if (this.isExist(item.RowId)) {
        let getIndex = limitArr.findIndex(e => e.item.RowId === item.RowId)
        // console.log("getIndex", getIndex)
        limitArr[getIndex] = { item: item, qty: qty }
      } else {
        limitArr = [...limitArr, { item: item, qty: qty }]
      }

      // console.log("abc>>>", limitArr)

      let quantityLimit = limitArr.reduce((acc, item) => acc + item.qty, 0)

      // console.log("limit>>>here", modifiers[index], quantityLimit)

      if (
        modifiers[index].details.MaxQuantity == "0" ||
        // limit.length < modifiers[index].details.MaxQuantity
        quantityLimit <= modifiers[index].details.MaxQuantity
      ) {
        if (this.isExist(item.RowId)) {
          selectedIndex.map(e => {
            if (e.item.RowId === item.RowId) {
              e.qty = qty
            }
          })
          totalPriceCounter(Number(item.Price) * qty, true)
          getSelectedAddOns([...selectedIndex])
          this.setState({
            selectedIndex: [...selectedIndex],
          })
          // console.log("Step 1>>>>>")
        } else {
          totalPriceCounter(Number(item.Price) * qty, true)
          getSelectedAddOns([...selectedIndex, { item: item, qty: qty }])
          this.setState({
            selectedIndex: [...selectedIndex, { item: item, qty: qty }],
          })
          // console.log("Step 2>>>>>")
        }
      } else {
        Alert.alert(
          "Limit Reached",
          "You can not select more items in this group",
          [{ text: "OK", onPress: () => console.log("OK Pressed") }],
          { cancelable: false },
        )
      }
    }
  }

  getSelectedQty = itemId => {
    let qty = 1
    //@ts-ignore
    const { selectedIndex } = this.state
    selectedIndex.filter(itemDetails => {
      if (itemDetails.item.RowId == itemId) {
        qty = itemDetails.qty
      }
    })
    return qty
  }

  isExist = itemId => {
    let exist = false
    //@ts-ignore
    const { selectedIndex } = this.state
    selectedIndex.filter(itemDetails => {
      if (itemDetails.item.RowId == itemId) {
        exist = itemDetails.item.RowId == itemId
      }
    })
    return exist
  }
  toggleModal = () => {
    //@ts-ignore
    const { isVisible } = this.state
    this.setState({
      isVisible: !isVisible,
    })
  }
  setQtyModalItems = itemIndex => {
    const { selectedModifier } = this.state

    let obj = {
      ...selectedModifier,
    }

    obj.qty = itemIndex

    this.setState({
      selectedQty: itemIndex,
      selectedItem: itemIndex,
      selectedModifier: obj,
    })
  }

  _renderContent = (val, modifierIndex) => {
    const { modifiers, selectedAddOns } = this.props

    //@ts-ignore
    const {
      selectedQty,
      selectedItem,
      maxQty,
      selectedIndex,
      isVisible,
      isOpen,
      // modifierIndex,
      selectedModifier,
    } = this.state
    // console.log("VAL ITEMS === === ====", val.details.items)
    val.details.items.sort(function (a, b) {
      var keyA = Number(a.SortingID),
        keyB = Number(b.SortingID);
      // Compare the 2 dates
      if (keyA < keyB) return -1;
      if (keyA > keyB) return 1;
      return 0;
    });
    // console.log("buttonsArray", val.details.items)
    return (
      <View key={modifierIndex} style={{ padding: 10 }}>
        {val.details.items.map((valItem, index) => {

          return (
            <ACheckBox
              key={index}
              selectedQunatity={this.getSelectedQty(valItem.RowId)}
              isSimple={valItem.MaxQuantity < 2}
              showXInstead={val.details.CategoryName === "Remove"}
              selectedIndex={selectedIndex}
              onPress={(obj, i, qty) => {
                let tempObj = {}
                let before = selectedIndex.filter(e => e.item.RowId === obj.RowId)
                if (before.length) {
                  tempObj = {
                    modifierIndex,
                    ...before[0].item,
                    qty: before[0].qty,
                  }
                } else {
                  tempObj = {
                    modifierIndex,
                    ...obj,
                    qty,
                  }
                }

                this.setState({
                  maxQty: valItem.MaxQuantity,
                  selectedModifier: tempObj,
                  modifierIndex,
                })

                if (valItem.MaxQuantity > 1) {
                  this.toggleModal()
                } else {
                  this.toggleAddOn(tempObj, qty, modifierIndex)
                }
              }}
              buttonsArray={[valItem]}
              valueItem={val}
            />
          )
        })}
      </View>
    )
  }

  render() {
    const { modifiers, selectedAddOns } = this.props

    //@ts-ignore
    const {
      selectedQty,
      selectedItem,
      maxQty,
      selectedIndex,
      isVisible,
      isOpen,
      modifierIndex,
      selectedModifier,
    } = this.state

    // console.log("selectedIndex", selectedIndex)

    return (
      <View>
        {modifiers && modifiers.length > 0 && (
          <AnimatedList
            style={{ marginBottom: 16 }}
            dataArray={modifiers}
            renderHeader={(val, index) => (
              <AModifier key={index} label={val.details.CategoryName} />
            )}
            renderContent={this._renderContent}
            animation
            selectedArr={selectedAddOns}
          />
        )}

        <SelectQuantity
          selectedQty={selectedQty}
          selectedItem={selectedModifier.qty || selectedItem}
          onChange={(itemValue, itemIndex) => {
            this.setQtyModalItems(itemIndex)
          }}
          onDonePress={(qty: number) => {
            //@ts-ignore
            const { selectedModifier } = this.state
            let obj = {
              ...selectedModifier,
            }

            obj["qty"] = qty

            this.setState({ selectedModifier: obj }, () => {
              this.toggleModal()
              this.quantityAddOn(selectedModifier, qty, modifierIndex)
            })
          }}
          onCancelPress={() => {
            this.toggleModal()
          }}
          maxQty={maxQty}
          isVisible={isVisible}
        />
      </View>
    )
  }
}
