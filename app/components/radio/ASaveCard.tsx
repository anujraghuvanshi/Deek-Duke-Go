import React, { Component } from "react"
import { Text, View, TouchableOpacity, Image } from "react-native"
import { fonts } from "../../theme/fonts"
import getIcon from "../utils/getIcon"

interface Props {
  saveCard?: boolean | false
  onClick?: () => void
}
export default class ASaveCard extends Component<Props> {
  render() {
    //@ts-ignore
    const { saveCard, onClick } = this.props
    return (
      <View
        style={{
          flexDirection: "row",
          // width: Platform.OS == "android" ? 95 : 80,
          justifyContent: "space-between",
          marginLeft: 20,
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onClick}
          style={{
            height: 15,
            width: 15,
            borderRadius: 2,
            borderWidth: 1,
            justifyContent: "center",
            borderColor: "#fff",
          }}
        >
          {saveCard && <Image style={{ height: 10, width: 12 }} source={getIcon("tick")} />}
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} onPress={onClick}>
          <Text
            style={{
              fontSize: 15,
              color: "#fff",
              top: 0,
              fontFamily: fonts.hBold,
              marginLeft: 10,
            }}
          >
            Save Card
          </Text>
        </TouchableOpacity>
      </View>
    )
  }
}
