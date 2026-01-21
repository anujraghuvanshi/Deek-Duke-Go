import { StyleSheet, Dimensions } from "react-native"
import { spacing, color, fonts } from "../../theme"
import DeviceInfo from "react-native-device-info"
const width = Dimensions.get("screen").width
const height = Dimensions.get("screen").height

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
    marginTop: 10,
  },
  spinRules: {
    textAlign: "center",
    textAlignVertical: "center",
    alignSelf: "center",
    fontSize: 40,
    fontFamily: "BrushUp",
    color: "#fff",
    width: width * 0.35,
    marginTop: 20,
  },

  letsGoView: {
    // position: "absolute",
    marginTop: height * 0.1,
  },
  letsGoButton: {
    backgroundColor: color.primaryColor,
    width: width * 0.6,
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 5,
  },
  letsGoText: {
    fontSize: 33,
    color: "#fff",
    fontFamily: "BrushUp",
  },
  cancel: {
    textDecorationLine: "underline",
    alignSelf: "center",
    fontWeight: 'bold',
    marginTop: 15,
    fontSize: 20,
  },
})
