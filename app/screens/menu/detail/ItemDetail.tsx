import React from "react"
import {
  TextStyle,
  View,
  ViewStyle,
  Text,
  ScrollView,
  Dimensions,
  Platform,
  ImageBackground,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { color, spacing } from "../../../theme"
import { Header, Wallpaper } from "../../../components"
import Modal from "react-native-modal"
import DeviceInfo from "react-native-device-info"
import PinchZoomGesture from "../../../components/PinchZoomGesture"

let hasNotch = DeviceInfo.hasNotch()

export interface ItemDetailProps extends NavigationInjectedProps<{}> {
  title?: string
  url?: string
  isVisible?: boolean
  onClose?: () => void
  cartCount: any
}

export const ItemDetail: React.FunctionComponent<ItemDetailProps> = props => {
  const { url, title, onClose, cartCount } = props
  return (
    <Modal
      animationOut={"slideOutRight"}
      animationIn={"slideInRight"}
      isVisible={props.isVisible}
      style={FULL}
      onBackButtonPress={onClose}
    >
      <ImageBackground
        style={{ flex: 1 }}
        source={require("../../../components/wallpaper/bkg.png")}
      >
        <Header
          onLogoPress={() => {
            props.navigation.openDrawer()
          }}
          showLogoImage={false}
          showOrder={true}
          leftIcon={"back"}
          style={HEADER}
          showHeaderText={true}
          headerText={"MENU"}
          titleStyle={HEADER_TITLE}
          showBackIcon={true}
          onLeftPress={props.onClose}
          orderAmount={cartCount}
        />
        {/* <Wallpaper /> */}

        {/* <ScrollView style={{ padding: 20 }} preset="scroll"> */}
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: Dimensions.get("window").height - 250,
          }}
        >
          <Text
            style={{
              position: "absolute",
              color: color.white,
              fontSize: 18,
              fontWeight: "bold",
              top: 0,
            }}
          >
            {title}
          </Text>

          <PinchZoomGesture
            imageStyle={{
              width: Dimensions.get("window").width,
              height: 200,
            }}
            url={url}
          />
        </View>
        {/* </ScrollView> */}
      </ImageBackground>
    </Modal>
  )
}

const FULL: ViewStyle = {
  flex: 1,
  margin: 0,
  backgroundColor: color.black50,
}

const HEADER: TextStyle = {
  paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
  paddingHorizontal: 5,
  backgroundColor: "#000",
  height: 80,
}

const HEADER_TITLE: TextStyle = {
  fontSize: 20,
  textAlign: "center",
  letterSpacing: 1.5,
  fontFamily: "BrushUp",
}
