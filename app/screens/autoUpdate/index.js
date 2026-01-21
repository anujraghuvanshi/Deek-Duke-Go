import React from "react"
import { View, StyleSheet, Linking, Platform, Text } from "react-native"
import { Wallpaper } from "../../components"
import BottomButton from "../../components/button/BottomButton"
import { fonts, color } from "../../theme"
import { RootNavigation } from "../../navigation"
import { clearAsyncStorage } from "../../components/utils/CartSetter"
import { logoutUser, resetFav } from "../../redux/actions"
import { useDispatch } from "react-redux"

const AutoUpdate = ({ navigation }) => {
  const dispatch = useDispatch()
  const onLogout = async () => {
    navigation.navigate("Menu")
    navigation.navigate("Login")
    await clearAsyncStorage()
    // dispatch(logoutUser())
    // dispatch(resetFav())

    // RootNavigation.navigate("Home", { params: "" })
    // RootNavigation.navigate("Login", { params: "" })
  }
  const handlePress = () => {
    // console.warn(RootNavigation.navigate("Home"))
    // navigation.RootNavigation("Home")
    // navigation.navigate("Login")
    // onLogout()
    let url =
      Platform.OS === "android"
        ? "market://details?id=com.zippyyum.deekduke"
        : "https://apps.apple.com/lb/app/deek-duke-go/id1205636562"

    Linking.openURL(url).catch(err => alert("Invalid Link"))
  }
  return (
    <View style={styles.container}>
      <Wallpaper />
      <View style={styles.innerContainer}>
        {/* <Text></Text> */}
        <View style={styles.buttonContainer}>
          <Text style={styles.appName}>Deek Duke Go</Text>
          <Text style={styles.message}>
            YOUR APP VERSION IS OUT OF DATE. UPDATE TO OUR LATEST VERSION NOW FOR THE BEST
            EXPERIENCE.
          </Text>
          <BottomButton label="UPDATE APP NOW" onPress={handlePress} />
        </View>
      </View>
    </View>
  )
}

export default AutoUpdate

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black50,
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    width: "60%",
  },
  appName: {
    fontSize: 35,
    fontFamily: "BrushUp",
    alignSelf: "center",
    color: color.primaryColor,
  },
  message: {
    marginVertical: 20,
    fontFamily: fonts.mBold,
    textAlign: "center",
    letterSpacing: 0.2,
    color: "#fff",
    fontSize: 16,
  },
})
