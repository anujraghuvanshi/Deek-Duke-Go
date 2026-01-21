import React, { Component } from "react"
import { Text, View, StyleSheet, ViewStyle } from "react-native"
import { color } from "../../theme"
import { fonts } from "../../theme/fonts"
interface Props {
  label?: string
  value?: any
  containerStyle?: ViewStyle
  time: any
  onTimePress: any
}
export default class DetailComp extends Component<Props> {
  render() {
    const { time, onTimePress, label, value, containerStyle } = this.props
    console.log("Address",this.props)
    return (
      <View
        style={[
          { paddingTop: 5, paddingBottom: 10, paddingLeft: 10, paddingRight: 10 },
          containerStyle,
        ]}
      >
        <Text style={[style.fontFam, { paddingBottom: 5, fontSize: 13, fontFamily: fonts.hBold }]}>
          {label ? label : "Address"}
        </Text>
        <View
          style={[
            {
              borderBottomWidth: 1,
              borderBottomColor: color.white,
            },
          ]}
        >
          {time ? (
            <Text
              onPress={onTimePress}
              style={[style.fontFam, { fontSize: 16, fontFamily: fonts.hLight }]}
            >
              {time ? time.Name : " "}
            </Text>
          ) : (
            <Text style={[style.fontFam, { fontSize: 16, fontFamily: fonts.hLight }]}>
              {value
                ? `${value.CityName && value.CityName} ${value.Line1} ${value.Line2} ${value.AptNumber} ${
                    value.CompanyName
                  }`
                : " "}
            </Text>
          )}
        </View>
      </View>
    )
  }
}
const style = StyleSheet.create({
  fontFam: {
    fontFamily: "Helvetica",
    color: color.white,
  },
})
