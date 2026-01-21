import React, { useState, useEffect } from "react"
import {
  View,
  ViewStyle,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  Linking, BackHandler
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import { ScrollView } from "react-native-gesture-handler"
import { useSelector, useDispatch } from "react-redux"
import { contactUs } from "../../redux/actions"
import { onCall } from "../../utils"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import { fonts } from "../../theme/fonts"

export interface WeAreListeningProps extends NavigationInjectedProps<{}> {
  onBackPress?: () => void
}

export const WeAreListening: React.FunctionComponent<WeAreListeningProps> = props => {
  const onBackPress = React.useMemo(() => () => props.navigation.goBack(null), [props.navigation])
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const dispatch = useDispatch()
  const [detailsToSent, setDetailsToSent] = useState({ subject: null, message: null })
  function handleBackButtonClick() {
    if (props.route.params.Id === "7") {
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
    <View style={[FULL]}>
      <Wallpaper />
      <Header
        onLeftPress={onBackPress}
        headerText={"We're Listening"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />

      <ScrollView
        style={{
          backgroundColor: color.blackHalf,
        }}
      >
        <View>
          <View style={[style.center, style.padTRL]}>
            <Text style={style.fontFam}>Please share your feedback!</Text>
            <Text style={style.fontFam}>Fill in the below or email us at:</Text>
            <Text
              onPress={() => Linking.openURL(`mailto:contact@deekduke.com`)}
              style={[
                style.fontFam,
                { color: color.primaryColor, textDecorationLine: "underline" },
              ]}
            >
              contact@deekduke.com
            </Text>
          </View>

          <View style={[style.center, { paddingTop: 20 }]}>
            <Text style={style.fontFam}>Subject</Text>
            <View
              style={{
                width: "80%",
                height: 60,
              }}
            >
              <ImageBackground
                resizeMode={"contain"}
                style={style.bgImage}
                source={getIcon("inputBorder")}
              >
                <TextInput
                  onChangeText={change => {
                    setDetailsToSent({ ...detailsToSent, subject: change.replace(/[^a-zA-Z ]/g, "") })
                  }}
                  style={{ color: color.primaryColor }}
                />
              </ImageBackground>
            </View>
          </View>

          <View style={[style.center, { paddingTop: 20 }]}>
            <Text style={style.fontFam}>Message</Text>
            <View
              style={{
                width: "100%",
                flex: 1,
                paddingLeft: 40,
                paddingRight: 40,
              }}
            >
              <ImageBackground
                resizeMode={"contain"}
                style={{
                  height: 250,
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                source={getIcon("textAreaBorder")}
              >
                <TextInput
                  multiline
                  onChangeText={change => {
                    setDetailsToSent({ ...detailsToSent, message: change.replace(/[^a-zA-Z ]/g, "") })
                  }}
                  style={[
                    style.textInput,
                    {
                      height: 200,
                      width: "100%",
                      textAlignVertical: "top",
                      marginRight: 15,
                      borderWidth: 0,
                    },
                  ]}
                />
              </ImageBackground>
            </View>
          </View>

          <View style={[style.center]}>
            <TouchableOpacity
              onPress={() => {
                if (isLoggedIn) {
                  if (detailsToSent.message && detailsToSent.subject) {
                    dispatch(contactUs(detailsToSent))
                    AlertHelper.show("success", "Success", "Message sent successfully")
                    props.navigation.navigate("Home")
                  }
                } else {
                  props.navigation.navigate("Login")
                }
              }}
              style={style.submitButton}
            >
              <Image
                style={{ height: "100%", width: "100%" }}
                resizeMode={"contain"}
                source={getIcon("submitButton")}
              />
            </TouchableOpacity>
          </View>

          <View
            style={{
              height: 150,
              width: "100%",
              justifyContent: "center",
              alignContent: "center",
              alignItems: "center",
            }}
          >
            <TouchableOpacity onPress={() => onCall("04720005")}>
              <Image
                resizeMode={"contain"}
                style={{ height: 40, width: 40, marginBottom: 20, marginLeft: 20 }}
                source={getIcon("contactUs")}
              />
              <Text style={[style.fontFam, { color: color.primaryColor }]}>Contact Us</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}
const style = StyleSheet.create({
  header: {
    paddingTop: spacing[6],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  padTRL: {
    paddingTop: 35,
    paddingRight: 60,
    paddingLeft: 60,
  },
  bold: {
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 20,
    lineHeight: 15,
    textAlign: "center",
    letterSpacing: 1.5,
  },
  textInput: {
    width: "91%",
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    marginLeft: 15,
    padding: 20,
    color: color.primaryColor,
  },
  submitButton: {
    height: 40,
    width: "40%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  bgImage: {
    alignSelf: "stretch",
    flex: 1,
    justifyContent: "center",
    alignContent: "center",
    padding: 10,
  },
  fontFam: {
    fontFamily: fonts.hLight,
    fontSize: 14,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
})
