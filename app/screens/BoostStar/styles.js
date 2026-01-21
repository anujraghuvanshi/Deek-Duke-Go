import { StyleSheet, Dimensions } from "react-native"
import { spacing, color, fonts } from "../../theme"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

const { height } = Dimensions.get("window")

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  header: {
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    height: height * 0.1,
    backgroundColor: color.black,
  },
  innerContainer: {
    // alignItems: "flex-start",

    justifyContent: "space-between",
  },
  backImageContainer: {
    height: height * 0.28,
    width: "100%",
    alignSelf: "center",
    marginBottom: height * 0.02,

    // margin:10
  },
  textContainer: {
    position: "absolute",
    left: 15,
    bottom: 15,
  },
  title: {
    fontSize: 30,
    fontFamily: "BrushUp",
  },
  desc: {
    fontSize: 20,
    fontFamily: fonts.hBold,
  },
  backIcon: {
    height: "100%",
    width: "100%",
    borderRadius: 5,
  },
})
