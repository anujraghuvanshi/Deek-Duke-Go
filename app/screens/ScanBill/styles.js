import { StyleSheet } from "react-native"
import { spacing, color } from "../../theme"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(179,179,179)",
  },
  header: {
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  cameraContainer: {
    width: "80%",
    height: "40%",
  },
})
