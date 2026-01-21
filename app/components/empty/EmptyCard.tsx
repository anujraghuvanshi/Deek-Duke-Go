import React, { Component } from "react"
import { Text, View, Dimensions } from "react-native"
import { color } from "../../theme"
interface Props {
  message?: string
}

const { height } = Dimensions.get("window")

export default class EmptyCard extends Component<Props> {
  render() {
    const { message } = this.props
    return (
      <View
        style={{
          alignItems: "center",
          paddingTop: 100,
          height,
        }}
      >
        <Text style={{ color: color.white, fontSize: 30, fontFamily: "BrushUp" }}>
          {message ? message : "Nothing to show"}
        </Text>
      </View>
    )
  }
}
