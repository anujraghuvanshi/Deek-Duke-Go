import React, { Component } from "react"
import { Text, TouchableOpacity, TextStyle, ViewStyle } from "react-native"

export default class Bottom extends Component<Props> {
  render() {
    const { onClickLogin, disabled } = this.props
    return (
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={1}
        // onPress={onClickLogin}
        style={container}
      >
        <Text style={[billTextStyle, { fontSize: 30, color: "#ffb718" }]}>
          {`All Chicken \n   No rules`}
        </Text>
        {/* <Text style={[billTextStyle, { fontSize: 18, color: "#ffb718" }]}> dine-in Only </Text> */}
      </TouchableOpacity>
    )
  }
}

const billTextStyle: TextStyle = { fontFamily: "BrushUp", color: "#ffb718" }
const container: ViewStyle = {
  height: 80,
  backgroundColor: "#000",
  justifyContent: "center",
  alignItems: "center",
}
interface Props {
  navigation?: any
  onClickLogin: () => void
  disabled?: boolean
}
