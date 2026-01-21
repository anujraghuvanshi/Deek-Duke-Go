import React, { Component } from "react"
import { Text, View, Image } from "react-native"
import getIcon from "../../components/utils/getIcon"
import { color } from "../../theme"
interface Props {
  label?: string
  isOpen?: boolean
}
export default class AModifier extends Component<Props> {
  constructor(props) {
    super(props)
    this.state = {
      isOpen: false,
    }
  }

  render() {
    const { label, isOpen } = this.props
    //@ts-ignore
    // const { isOpen } = this.state

    return (
      <View
        style={{
          backgroundColor: "#303030" /* color.darkGray */,

          padding: 15,
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Image
          resizeMode={"contain"}
          style={{ height: 18, width: 18 }}
          source={getIcon(isOpen ? "arrowUp" : "downGray")}
        />
        <Text
          style={{
            paddingHorizontal: 20,
            color: color.white,
            fontFamily: "Helvetica",
            fontWeight: "700",
          }}
        >
          {label}
        </Text>
      </View>
    )
  }
}
