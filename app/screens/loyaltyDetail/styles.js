import { StyleSheet } from "react-native"
import { spacing, color, fonts } from "../../theme"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  header: {
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  seprator: {
    height: 0.8,
    width: "90%",
    backgroundColor: color.white,
    alignSelf: "center",
  },
  gotToMenu: {
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: 10,
    width: 150,
    paddingVertical: 6,
    backgroundColor: "black",
    fontSize: 27,
    fontFamily: "BrushUp",
    color: "#FBA928",
    alignSelf: "center",
  },
  reOrder: {
    textAlign: "center",
    textAlignVertical: "center",
    alignSelf: "center",
    fontSize: 27,
    fontFamily: "BrushUp",
    color: "#fff",
  },
  logoContaner: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  headerContainer: {
    width: "100%",
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 4 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
})
