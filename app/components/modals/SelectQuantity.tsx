import React, { Component } from "react"
import { Text, View, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import Modal from "react-native-modal"
import { color } from "../../theme"

interface Props {
  isVisible?: boolean
  onCancelPress?: () => void
  onDonePress?: (qty: number) => void
  maxQty?: number
  onChange?: (itemValue, itemIndex) => void
  selectedQty?: number
  selectedItem?: number
}

export default class SelectQuantity extends Component<Props> {
  constructor(props) {
    super(props)
    this.state = {
      selectedQuantity: props.selectedItem || 1,
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.selectedItem !== this.props.selectedItem) {
      this.setState({ selectedQuantity: this.props.selectedItem })
    }
  }

  getQuantity = () => {
    const { maxQty } = this.props
    let tmpQtyCount = []
    for (let index = 0; index <= maxQty; index++) {
      tmpQtyCount.push(index)
    }
    return tmpQtyCount
  }
  render() {
    const {
      isVisible,
      onCancelPress,
      onDonePress,
      onChange,
      selectedItem,
      selectedQty,
    } = this.props

    const { selectedQuantity } = this.state

    return (
      <Modal isVisible={isVisible} animationOut={"slideOutDown"}>
        <View style={style.parentContainer}>
          <View style={style.content}>
            <Text style={[style.btnText, { fontSize: 17 }]}>SELECT QUANTITY</Text>

            <ScrollView
              style={{ flex: 1, width: "100%" }}
              contentContainerStyle={{
                paddingBottom: 40,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {this.getQuantity().map((val, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.7}
                    onPress={() => {
                      onChange(val, index)
                      this.setState({ selectedQuantity: val })
                    }}
                    style={{
                      height: 40,
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "Helvetica",
                        fontSize: 15,
                        color: selectedItem == val ? color.primaryColor : "white",
                      }}
                    >
                      {val.toString()}
                    </Text>
                  </TouchableOpacity>
                )
              })}
            </ScrollView>
            <View style={style.buttonContainer}>
              <TouchableOpacity onPress={onCancelPress}>
                <Text style={style.btnText}>CANCEL</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onDonePress(selectedQuantity)
                }}
              >
                <Text style={style.btnText}>DONE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    )
  }
}
const style = StyleSheet.create({
  parentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "#000",
    height: 250,
    width: "85%",
    borderColor: color.white,
    borderWidth: 1,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: 40,
    position: "absolute",
    bottom: 0,
    backgroundColor: "#000",
    width: "100%",
    height: 40,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderTopColor: color.white,
    borderTopWidth: 1,
    alignItems: "center",
  },
  btnText: {
    color: color.white,
  },
  item: {
    backgroundColor: "#f9c2ff",
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
})
