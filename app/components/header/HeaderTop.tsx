import React, { Component } from "react"
import {
  Text,
  View,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  ViewStyle,
  Platform,
} from "react-native"
import { color, spacing } from "../../theme"
import getIcon from "../utils/getIcon"
import DeviceInfo from "react-native-device-info"
let deviceWidth = Dimensions.get("window").width
let hasNotch = DeviceInfo.hasNotch()

interface Props {
  showLeft?: boolean
  leftText?: string
  showCenter?: boolean
  centerText?: string
  showRightText?: boolean
  rightText?: string
  showRightIcon?: boolean
  showLeftText?: boolean
  showLogoOnLeft?: boolean
  onBackIconPress?: () => void
  onRightIconPress?: () => void
  onRightTextPress?: () => void
  containerStyle?: ViewStyle
  leftContainerStyle?: ViewStyle
  centerContainerStyle?: ViewStyle
  rightContainerStyle?: ViewStyle
}

export default class HeaderTop extends Component<Props> {
  render() {
    const {
      showLeft,
      leftText,
      showCenter,
      centerText,
      showRightText,
      rightText,
      showRightIcon,
      onRightIconPress,
      onRightTextPress,
      onBackIconPress,
      showLeftText,
      showLogoOnLeft,
      containerStyle,
      leftContainerStyle,
      rightContainerStyle,
      centerContainerStyle,
    } = this.props
    return (
      <View style={[style.container, containerStyle]}>
          {showLeft && (
          <TouchableOpacity style={style.left}>
            <React.Fragment>
              <TouchableOpacity
                activeOpacity={1}
                style={[
                  {
                    justifyContent: "center",
                    flexDirection: "row",
                    alignItems: "center",
                  },
                  leftContainerStyle,
                ]}
                onPress={onBackIconPress}
              >
                <Image
                  resizeMode={"contain"}
                  style={{ height: 25, width: 25 }}
                  source={getIcon("back")}
                />
                {showLogoOnLeft && (
                  <TouchableOpacity activeOpacity={1} style={{}}>
                    <Image
                      resizeMode={"contain"}
                      style={{ height: 40, width: 100, marginTop: Platform.OS == "ios" ? 11 : 0 }}
                      source={getIcon("headerLogo")}
                    />
                  </TouchableOpacity>
                )}
                {showLeftText && (
                  <Text style={style.leftText}> {leftText ? leftText : " Back"} </Text>
                )}
              </TouchableOpacity>
            </React.Fragment>
          </TouchableOpacity>
          )}
        <View style={[style.center, centerContainerStyle, {marginLeft: showLeft ? 0 : '33%'}]}>
          {showCenter && (
            <Text style={style.centerText}> {centerText ? centerText : " header"} </Text>
          )}
        </View>
        <View style={[style.right, rightContainerStyle]}>
          {showRightText && (
            <TouchableOpacity activeOpacity={1} onPress={onRightTextPress}>
              <Text style={{ color: color.white, fontSize: 20 }}>
                {rightText ? rightText : "right"}
              </Text>
            </TouchableOpacity>
          )}
          {showRightIcon && (
            <TouchableOpacity activeOpacity={1} onPress={onRightIconPress}>
              <Image
                resizeMode={"contain"}
                style={{ height: 40, width: 40 }}
                source={getIcon("plus")}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    )
  }
}

const style = StyleSheet.create({
  container: {
    // backgroundColor: color.black,
    // height: 80,
    // justifyContent: "space-between",
    // alignItems: "center",
    // flexDirection: "row",
    // paddingTop: hasNotch ? 20 : 0,
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
    flexDirection: "row",
    paddingHorizontal: spacing[4],
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    width: deviceWidth / 3,
    // backgroundColor: "green",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    //  padding: 10,
  },
  leftText: {
    fontSize: 20,
    color: color.white,
  },
  center: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
  },
  centerText: {
    fontSize: 23,
    fontFamily: "BrushUp",
    color: color.white,
  },
  right: {
    width: deviceWidth / 3,
    flex: 1,
    padding: 10,
    flexDirection: "row",
    justifyContent: "flex-end",
    // alignItems: "center",
  },
})
