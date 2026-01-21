import React, { Component } from "react"
import { Image, ImageStyle, Platform } from "react-native"
import FastImage from "react-native-fast-image"

interface Props {
  source?: any
  style?: ImageStyle
  resizeMode?: string
}

class CustomImage extends Component<Props> {
  render() {
    const { source, style, resizeMode } = this.props

    return Platform.OS == "ios" ? (
      //@ts-ignore
      <FastImage resizeMode={resizeMode} style={style} source={source} />
    ) : (
      //@ts-ignore
      <Image resizeMode={resizeMode} style={style} source={source} />
    )
  }
}
export default React.memo(CustomImage)
