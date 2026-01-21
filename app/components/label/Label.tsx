import React, { Component } from "react"
import { Text, View, StyleSheet } from "react-native"
interface Props {
  //onTextChange?: () => void
  label?: string
  labelColor?: string
}
export default class Label extends Component<Props> {

  render() {
    //@ts-ignore
    const {
      label,
      labelColor,
    } = this.props
    return (
      <View
        style={{
          paddingTop: 15,
        }}
      >
          <View>
            <Text
              style={[style.fontFam, { fontSize: 11, color: labelColor ? labelColor : "#d3d3d3" }]}
            >
              {label ? label : "Something"}
            </Text>
          </View>
      </View>
    )
  }
}
const style = StyleSheet.create({
  fontFam: { fontFamily: "Helvetica" },
})
