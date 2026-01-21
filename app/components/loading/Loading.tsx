import React, { Component } from "react"
import { View, ActivityIndicator, Platform } from "react-native"

interface Props {
  isLoadings?: boolean
}
export default class Loading extends Component<Props> {
  render() {
    //@ts-ignore
    const { isLoadings } = this.props
    console.log("ISLOADING", isLoadings)
    if (isLoadings) {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            zIndex: Platform.OS === 'android' ? 500 : 0
          }}
        >
          <ActivityIndicator animating={isLoadings} size="large" color="#fff" />
        </View>
      )
    } else {
      return null
    }
  }
}
