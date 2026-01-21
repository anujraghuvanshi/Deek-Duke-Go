import * as React from "react"
import {
  View,
  ViewStyle,
  TextStyle,
  Image,
  TouchableOpacity,
  ImageStyle,
  Platform,
} from "react-native"
import { HeaderProps } from "./header.props"
import { Button, Icon, Text } from "../"
import { spacing } from "../../theme"
import getIcon from "../utils/getIcon"
import { useSelector } from "react-redux"

// static styles
const ROOT: ViewStyle = {
  flexDirection: "row",
  paddingHorizontal: spacing[4],
  alignItems: "center",
  justifyContent: "space-between",
}
const OrderCount: ViewStyle = {
  backgroundColor: "#ffb718",
  borderRadius: 30 / 2,
  height: 30,
  width: 30,
  justifyContent: "center",
  alignItems: "center",
}
const TITLE: TextStyle = { textAlign: "center", fontFamily: "BrushUp" }
const TITLE_MIDDLE: ViewStyle = { flex: 1, justifyContent: "center" }
const LEFT: ViewStyle = { width: 32 }
const RIGHT: ViewStyle = { width: 32 }
const leftIconStyle: ImageStyle = { padding: 10, height: 40, width: 120 }
const orderContainer: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
}
const orderTextStyle: TextStyle = {
  fontSize: 20,
  color: "#ffb718",
  right: 5,
  top: 2,
  fontFamily: "BrushUp",
}
const LeftIconContainer: ViewStyle = {
  padding: 5,
  justifyContent: "center",
  flexDirection: "row",
  alignItems: "center",
}
const leftIconImage = require("./Asset5.png")
/**
 * Header that appears on many screens. Will hold navigation buttons and screen title.
 */
export const Header: React.FunctionComponent<HeaderProps> = props => {
  const {
    onLeftPress,
    onRightPress,
    rightIcon,
    leftIcon,
    headerText,
    headerTx,
    style,
    titleStyle,
    showHeaderText,
    showBackIcon,
    onLogoPress,
    showOrder,
    showLogoImage,
    onOrderPress,
    orderAmount,
    showMnuIcon,
    onMenuPress,
    backIconStyle,
    margLeft,
    rightText,
    rightTextStyle = {}
  } = props
  const header = headerText //|| (headerTx && translate(headerTx)) || ""

  const cartItems = useSelector(state => state.cart.cartItems)

  // const cartAmount = () => {
  //   let amount = cartItems.reduce((acc, item) => {
  //     acc = acc + item.qty
  //     return acc
  //   }, 0)

  //   return amount
  // }

  return (
    <View style={{ ...ROOT, ...style }}>
      {leftIcon ? (
        <View style={LeftIconContainer}>
          {showBackIcon && (
            <TouchableOpacity activeOpacity={1} style={{ paddingRight: 5 }} onPress={onLeftPress}>
              <Image style={[{ width: 25, height: 25 }, backIconStyle]} source={getIcon("back")} />
            </TouchableOpacity>
          )}
          {showMnuIcon && (
            <TouchableOpacity activeOpacity={1} style={{ paddingRight: 5 }} onPress={onMenuPress}>
              <Image style={{ width: 35, height: 25 }} source={getIcon("menu")} />
            </TouchableOpacity>
          )}

          {showLogoImage && (
            <TouchableOpacity
              onPress={onLogoPress}
              style={{ marginTop: Platform.OS == "ios" ? 11 : 0, marginLeft: margLeft }}
            >
              <Image resizeMode={"contain"} style={leftIconStyle} source={getIcon("headerLogo")} />
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <View style={LEFT} />
      )}
      {showHeaderText && (
        <View style={TITLE_MIDDLE}>
          <Text style={{ ...TITLE, ...titleStyle }} text={header} />
        </View>
      )}
      {showOrder && (
        <View style={orderContainer}>
          <TouchableOpacity
            hitSlop={{ top: 20, right: 100, bottom: 20, left: 50 }}
            onPress={orderAmount ? onOrderPress : null}
            activeOpacity={1}
          >
            <Text style={orderTextStyle}>My Order</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={orderAmount ? onOrderPress : null}
            style={OrderCount}
          >
            <Text style={{ fontWeight: "700" }}>{orderAmount}</Text>
          </TouchableOpacity>
        </View>
      )}

      {rightIcon ? (
        // <Button preset="link" onPress={onRightPress}>
        //   <Icon icon={rightIcon} />
        // </Button>

        <TouchableOpacity activeOpacity={1} style={{ paddingRight: 10 }} onPress={onRightPress}>
          <Image
            style={[{ width: 25, height: 25, tintColor: "white" }]}
            source={getIcon("rightArrow")}
          />
        </TouchableOpacity>
      ) : (
        !showOrder && !rightText && <View style={{ width: 30 }} />
      )}
      {rightText && (
        <Text numberOfLines={1} ellipsizeMode='tail'  adjustsFontSizeToFit style={[orderTextStyle, { color: "#fff", fontSize: 23 }, rightTextStyle]}>{rightText}</Text>
      )}
    </View>
  )
}
