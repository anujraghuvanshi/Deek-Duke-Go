import React, { useState, useEffect } from "react"
import {
  View,
  ViewStyle,
  Image,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Screen, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import Carousel, { Pagination } from "react-native-snap-carousel"
import Terms from "../../components/modals/Terms"
import CustomImage from "../../image/CustomImage"
import InAppUpdate from "../Loyality/InAppUpdate"

const { height, width } = Dimensions.get("window")

export interface LoginProps extends NavigationInjectedProps<{}> {}

export const Login: React.FunctionComponent<LoginProps> = props => {
  const [activeSlide, setActiveSlide] = useState(0)
  const [showTerms, setShowTerms] = useState(false)
  useEffect(() => {
    // InAppUpdate.checkUpdate() // this is how you check for update
    // Alert.alert("jjj")

    // InAppUpdate
    return () => {
      // cleanup
    }
  }, [])
  let _carousel
  const _renderItem = ({ item, index }) => {
    return (
      <View
        style={{
          width: "100%",

          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CustomImage
          resizeMode={"contain"}
          style={{
            height: item.img === "Go_Logo" ? "85%" : "90%",
            width: item.img === "Go_Logo" ? "85%" : "90%",
          }}
          source={getIcon(item.img)}
        />

        {item.img === "Go_Logo" && (
          <Text
            style={{
              fontSize: 25,
              fontFamily: "BrushUp",
              color: color.primaryColor,
            }}
          >
            Discover our app
          </Text>
        )}
      </View>
    )
  }
  const pagination = () => {
    return (
      <Pagination
        dotsLength={[{ img: "Go_Logo" }, { img: "walkthrough3_complete" }].length}
        activeDotIndex={activeSlide}
        dotStyle={style.doStyle}
        inactiveDotOpacity={0.4}
        inactiveDotScale={0.6}
      />
    )
  }
  const toggleTermsModal = () => {
    setShowTerms(!showTerms)
  }
  return (
    <View style={FULL}>
      <Wallpaper style={{ backgroundColor: color.black50 }} />
      <Screen style={CONTAINER} backgroundColor={"rgba(0,0,0,0.15)"}>
        <View style={style.headerContainer}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.goBack()
            }}
            style={{
              justifyContent: "center",
              alignItems: "center",
              height: 40,
              width: 40,
            }}
          >
            <Image
              style={{ height: 18, width: 18 }}
              resizeMode={"contain"}
              source={getIcon("close")}
            />
          </TouchableOpacity>
          <View style={style.logoContaner}>
            <Image
              style={{ height: 100, width: 80 }}
              resizeMode={"contain"}
              source={getIcon("headerLogo")}
            />
          </View>
        </View>
        <View style={{ height: "65%" }}>
          <Carousel
            ref={c => {
              _carousel = c
            }}
            data={[{ img: "Go_Logo" }, { img: "walkthrough3_complete" }]}
            renderItem={_renderItem}
            sliderWidth={height}
            itemWidth={width}
            onSnapToItem={index => {
              setActiveSlide(index)
            }}
          />
          {pagination()}
        </View>
        <TouchableOpacity
          onPress={() => props.navigation.navigate("PhoneVerification")}
          style={style.loginButton}
        >
          <Text style={{ fontSize: 28, fontFamily: "BrushUp" }}>Login</Text>
        </TouchableOpacity>
        <View style={style.termsContaner}>
          <Text style={{ fontFamily: "Helvetica" }}>Tap "Login" to accept the </Text>
          <Text onPress={toggleTermsModal} style={style.termsText}>
            Terms and conditions
          </Text>
        </View>
        <Terms closeModal={toggleTermsModal} isVisible={showTerms} />
      </Screen>
    </View>
  )
}

const FULL: ViewStyle = {
  flex: 1,
}
const CONTAINER: ViewStyle = {
  backgroundColor: color.transparent,
  paddingHorizontal: spacing[4],
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
}
const style = StyleSheet.create({
  doStyle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
  },
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  loginButton: {
    borderWidth: 5,
    borderColor: color.white,
    height: 60,
    width: 140,
    justifyContent: "center",
    alignItems: "center",
  },
  termsText: {
    fontFamily: "Helvetica",
    color: color.primaryColor,
    textDecorationLine: "underline",
  },
  termsContaner: {
    padding: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContaner: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
})
