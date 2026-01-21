import React, { useEffect } from "react"
import { TextStyle, View, ViewStyle, ImageStyle, Image } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Screen, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
export const logo = require("./Asset1.png")
export const Asset2 = require("./Asset2.png")

const FULL: ViewStyle = { flex: 1 }
const CONTAINER: ViewStyle = {
  backgroundColor: color.transparent,
  paddingHorizontal: spacing[4],
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  flex: 1,
}
const IGNITE: ImageStyle = {
  marginVertical: spacing[6],
  alignSelf: "center",
  height: 100,
  width: 200,
}
const logoTextStyle: TextStyle = {
  fontSize: 90,
  fontWeight: "bold",
  justifyContent: "center",
  textAlign: "center",
  fontFamily: "BrushUp",
}

export interface SplashScreenProps extends NavigationInjectedProps<{}> {}

export const SplashScreen: React.FunctionComponent<SplashScreenProps> = props => {
  //const goBack = React.useMemo(() => () => props.navigation.goBack(null), [props.navigation])

  useEffect(() => {
    setTimeout(() => {
      props.navigation.navigate("App")
    }, 1000)
  }, [])
  return (
    <View style={FULL}>
      <Wallpaper style={{ opacity: 0.3 }} />
      <Screen style={CONTAINER} preset="scroll" backgroundColor={"rgba(0,0,0,0.51)"}>
        <Image resizeMode={"contain"} source={logo} style={[IGNITE]} />
        <Text style={logoTextStyle}>DEEK</Text>
        <Text style={logoTextStyle}>DUKE</Text>
        <Image source={Asset2} resizeMode={"contain"} style={[IGNITE]} />
      </Screen>
    </View>
  )
}
