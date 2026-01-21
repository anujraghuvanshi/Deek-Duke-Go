import React, { Component } from "react"
import { Text, TouchableOpacity } from "react-native"
import getIcon from "../../components/utils/getIcon"
import { color } from "../../theme"
import CustomImage from "../../image/CustomImage"

interface Props {
  store?: any
  navigation?: any
}
export default class LocationCard extends Component<Props> {
  render() {
    const {
      store: { Name },
      store,
      navigation,
    } = this.props

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("LocationDetailCard", { store: store })
        }}
        style={{ justifyContent: "center", alignItems: "center", padding: 5 }}
      >
        <CustomImage
          resizeMode={"contain"}
          style={{ width: 50, height: 50 }}
          source={getIcon("location")}
        />
        <Text
          style={{ color: color.primaryColor, fontSize: 40, padding: 10, fontFamily: "BrushUp" }}
        >
          {Name}
        </Text>
      </TouchableOpacity>
    )
  }
}
