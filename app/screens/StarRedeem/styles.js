import { StyleSheet } from "react-native"
import { color, fonts, spacing } from "../../theme"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  headerContainer: {
    flexDirection: "row",
    paddingHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 8 : !hasNotch && Platform.OS === "ios" ? 6 : 4],
    paddingBottom: 25,
  },
  backIcon: {
    height: 18,
    width: 18,
  },
  backButton: {
    fontSize: 24,
    fontFamily: "BrushUp",
    color: color.white,
    marginLeft: 18,
  },
  desContainer: {
    backgroundColor: color.primaryColor,
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  amountText: {
    fontSize: 40,
    color: color.white,
    fontFamily: "BrushUp",
  },
  title: {
    fontSize: 22,
    fontFamily: "BrushUp",
    color: color.black,
  },
  seprator: {
    height: 1,
    width: "100%",
    backgroundColor: color.whiteHalf,
  },
  settleText: {
    fontSize: 28,
    fontFamily: "BrushUp",
    color: color.primaryColor,
    marginBottom: 15,
  },
  paymentContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  radioContainer: {
    height: 14,
    width: 14,
    borderRadius: 30,
    borderColor: color.white,
    borderWidth: 1.5,
  },
  paymentText: {
    fontSize: 22,
    color: color.white,
    fontFamily: "BrushUp",
    marginLeft: 10,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: color.white,
    borderRadius: 5,
    width: "100%",
    fontSize: 14,
    fontFamily: "BrushUp",
    color: "rgb(122,121,116)",
    paddingHorizontal: 10,
    height: 45,
  },
  cardInfoText: {
    color: color.white,
    opacity: 0.6,
    marginLeft: 30,
    fontFamily: fonts.mRegular,
  },
})
