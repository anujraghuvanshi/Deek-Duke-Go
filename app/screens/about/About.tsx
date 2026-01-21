import React, { useState, useEffect } from "react"
import { View, ViewStyle, Image, TouchableOpacity, StyleSheet, Linking, BackHandler } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { ScrollView } from "react-native-gesture-handler"
import getIcon from "../../components/utils/getIcon"
import Terms from "../../components/modals/Terms"
import { fonts } from "../../theme/fonts"
import VersionInfo from "react-native-version-info"
import { useSelector } from "react-redux"
export interface AboutProps extends NavigationInjectedProps<{}> { }

export const About: React.FunctionComponent<AboutProps> = props => {
  const [showTerms, setShowTerms] = useState(false)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)

  const toggleTermsModal = () => {
    setShowTerms(!showTerms)
  }
  function handleBackButtonClick() {
    if (props.route.params.Id === "5") {
      isLoggedIn 
        ? props.navigation.navigate("Home")
        : props.navigation.navigate("Menu");
      return true;
    }
  }
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButtonClick);
    };
  }, []);
  return (
    <View style={FULL}>
      <Wallpaper />

      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"ABOUT"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
      />

      <ScrollView style={{ padding: 10, backgroundColor: color.blackHalf }}>
        <View>
          <Image
            resizeMode={"contain"}
            style={{ height: 50, width: 160, alignSelf: "center" }}
            source={getIcon("headerLogo")}
          />
          <Text style={[style.fontFam, { marginTop: 20, marginHorizontal: 10 }]}>
            We are all about an amazing Chicken Experience! {"\n"}
            <Text>You can visit our website on</Text>{" "}
            <Text
              onPress={() => {
                Linking.openURL("https://www.deekduke.com")
              }}
              style={[style.textStyle]}
            >
              www.deekduke.com
            </Text>{" "}
            <Text>or contact us directly on</Text>{" "}
            <Text
              onPress={() => {
                Linking.openURL(`mailto:contact@deekduke.com`)
              }}
              style={[style.textStyle]}
            >
              {"contact@deekduke.com"}
            </Text>
          </Text>
        </View>
      </ScrollView>
      <View
        style={{
          padding: 10,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={[style.fontFam, { fontSize: 14, color: "#fff" }]}>
          Brought to you by IT&Beyond
        </Text>
        {/* </View> */}
      </View>
      <View style={{ bottom: 0, backgroundColor: color.black }}>
        <View
          style={{
            padding: 10,
            backgroundColor: color.gray50,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={[style.fontFam, { fontSize: 14, fontFamily: fonts.hLight }]}>
            Version {VersionInfo.appVersion}
          </Text>
          <Text style={[style.fontFam, { fontSize: 14, fontFamily: fonts.hLight }]}>
            Your app is up-to-date
          </Text>
          <TouchableOpacity onPress={toggleTermsModal}>
            <Text
              style={[
                style.fontFam,
                style.textStyle,
                { fontSize: 14, paddingTop: 20, paddingBottom: 10, fontFamily: fonts.hLight },
              ]}
            >
              Terms and Conditions
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <Terms closeModal={toggleTermsModal} isVisible={showTerms} />
    </View>
  )
}

const FULL: ViewStyle = { flex: 1, backgroundColor: color.black50 }

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  fontFam: {
    fontFamily: fonts.hLight,
    fontSize: 14,
  },
  textStyle: {
    color: color.primary,
    textDecorationLine: "underline",
  },
})
