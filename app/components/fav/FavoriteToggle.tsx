import React, { Component } from "react"
import { View, TouchableOpacity, Image, ViewStyle, ImageStyle } from "react-native"
import getIcon from "../utils/getIcon"
interface Props {
  isSelected?: boolean
  mainContainerStyle?: ViewStyle
  iconStyle?: ImageStyle
  toggleFav?: () => void
}
class FavoriteToggle extends Component<Props> {
  constructor(props) {
    super(props)
    const { isSelected } = this.props
    this.state = {
      isFav: isSelected,
    }
  }
  render() {
    //@ts-ignore
    const { isFav } = this.state
    const { mainContainerStyle, iconStyle, toggleFav, isSelected } = this.props

    return (
      <View style={[{ position: "absolute", zIndex: 1, right: 50, top: 20 }, mainContainerStyle]}>
        <TouchableOpacity
          hitSlop={{ top: 20, bottom: 20, left: 50, right: 50 }}
          onPress={() => {
            toggleFav()
          }}
        >
          <Image
            resizeMode="contain"
            style={[{ height: 40, width: 40 }, iconStyle]}
            source={getIcon(isSelected ? "heartFilled" : "heart")}
          />
        </TouchableOpacity>
      </View>
    )
  }
}
export default React.memo(FavoriteToggle)
