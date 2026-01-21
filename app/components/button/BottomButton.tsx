import React, { Component } from "react"
import { Text, TouchableOpacity, StyleSheet, Platform, SafeAreaView } from "react-native"
import { color } from "../../theme"
import DeviceInfo from "react-native-device-info"
import { connect } from "react-redux"
import { AlertHelper } from "../alertHelper/AlertHelper"

let hasNotch = DeviceInfo.hasNotch()

interface Props {
  label?: string
  onPress?: () => void
  disabled?: boolean
  btnStyle?: any
  isConnect: any
}
class BottomButton extends Component<Props> {
  render() {
    const { label, onPress, disabled, btnStyle, isConnect } = this.props
    // console.log("LABEL PROPS", label)
    return (
      <SafeAreaView>
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            isConnect ? onPress() : AlertHelper.show("error", "Error", "No Internet Connection")
          }}
          style={[style.nextContainer, { opacity: disabled ? 0.4 : 1 }, btnStyle]}
        >
          <Text style={[style.fontFam, { color: color.black, fontWeight: "bold" }]}>
            {label ? label : "NEXT"}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    )
  }
}

const mapStateToProps = state => ({
  isConnect: state.auth.isConnected,
})

export default connect(mapStateToProps)(BottomButton)

const style = StyleSheet.create({
  nextContainer: {
    height: 35,
    // marginBottom: hasNotch && Platform.OS === "ios" ? 37 : 0,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
  },

  fontFam: {
    fontFamily: "Helvetica",
  },
})
