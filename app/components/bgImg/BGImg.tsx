import { View } from "native-base"
import React from "react"
import { ImageBackground } from "react-native"

export default function BGImg({ children, style, Img }) {
  return (
    <ImageBackground source={{ uri: Img }} style={style}>
      <View>{children}</View>
    </ImageBackground>
  )
}
