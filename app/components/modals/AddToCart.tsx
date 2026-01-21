import React, { Component } from "react"
import { Text, View, TouchableOpacity, StyleSheet, Image } from "react-native"
import Modal from "react-native-modal"
import { color } from "../../theme"
import getIcon from "../utils/getIcon"
import { RNNumberStepper } from "react-native-number-stepper"
import { connect } from 'react-redux'

interface Props {
  isVisible: boolean
  closeModal: () => void
  onQuickOrderClick?: (qty: number) => void
  onCustomizeOrder?: () => void
  showCustmizeOrder?: boolean
  showQucikOrder?: boolean
  quickOrder?: boolean
}
class AddToCart extends Component<Props> {
  constructor(props) {
    super(props)
    this.state = {
      qty: 1,
    }
  }


  render() {
    const {
      isVisible,
      closeModal,
      onQuickOrderClick,
      onCustomizeOrder,
      showCustmizeOrder,
      showQucikOrder,
      quickOrder
    } = this.props
    //@ts-ignore
    const { qty } = this.state
    // console.log("SHOW Customize order<><><><><><><>><", quickOrder, showCustmizeOrder)
    return (
      <Modal
        style={{ flex: 1, margin: 0, bottom: 0, justifyContent: "flex-end" }}
        isVisible={isVisible}
        onBackButtonPress={closeModal}
      >
        <View style={style.parentContainer}>
          <TouchableOpacity onPress={closeModal} style={style.closeButton}>
            <Image
              style={{ width: 40, height: 40 }}
              resizeMode={"contain"}
              source={getIcon("closebutton")}
            />
          </TouchableOpacity>
          <View style={style.buttonContainer}>
            <Text style={style.textStyle}>ADD TO MY ORDER</Text>
          </View>
          {showQucikOrder && (
            <RNNumberStepper
              value={1}
              // autoRepeat={true}
              minValue={1}
              stepValue={1}
              onChange={(nValue, oValue) => {
                this.setState({
                  qty: nValue,
                })
              }}

              width={"80%"}
              labelBackgroundColor={color.black}
              buttonsContainerWidth={130}
              buttonsBackgroundColor={color.black}
              borderColor={color.primaryColor}
              borderWidth={1}
              cornorRadius={0}
            />
          )}
          {qty !== 0 && showQucikOrder && quickOrder && (
            <TouchableOpacity
              onPress={() => onQuickOrderClick(qty)}
              style={[style.buttonContainer, style.border, { backgroundColor: color.primaryColor }]}
            >
              <Text style={style.textStyle}>QUICK ORDER</Text>
            </TouchableOpacity>
          )}
          {showCustmizeOrder && (
            <TouchableOpacity
              onPress={onCustomizeOrder}
              style={[style.buttonContainer, style.border]}
            >
              <Text style={style.textStyle}>CUSTOMIZE</Text>
            </TouchableOpacity>
          )}
        </View>
      </Modal>
    )
  }
}
const style = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    height: 60,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  parentContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: 370,
    backgroundColor: color.black,
    bottom: 0,
  },
  closeButton: {
    backgroundColor: color.whiteHalf,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 60,
    width: 60,
  },
  border: {
    borderWidth: 1,
    borderColor: color.primaryColor,
  },
  textStyle: {
    color: color.white,
    fontFamily: "BrushUp",
    fontSize: 28,
  },
})
// const mapStateToProps = state => {
//   console.log("ADD TO CART<><><><><>", state.menu.menuItemByCategory)

//   return {
//     state: state.menu.menuItemByCategory
//   }
// };
// export default connect(mapStateToProps)(AddToCart);
export default AddToCart;

