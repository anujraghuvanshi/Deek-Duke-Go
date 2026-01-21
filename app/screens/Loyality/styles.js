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
    width: "100%",
    height: 80,
    paddingBottom: 30,
    backgroundColor: color.black,
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileIcon: {
    height: 150,
    width: "80%",
  },
  userName: {
    fontSize: 25,
    fontFamily: "BrushUp",
    flexBasis: "40%",
  },
  nameContainer: {
    flex: 1,
    paddingLeft: 15,
  },
  heroContainer: {
    flexDirection: "row",
    width: "100%",
    borderRadius: 30,
    justifyContent: "center",
  },
  rocketIcon: {
    height: 18,
    width: 18,
  },
  heroText: {
    fontSize: 28,
    fontFamily: "BrushUp",
    color: color.primaryColor
  },
  rightIcon: {
    height: 10,
    width: 10,
    tintColor: "white",
    marginTop: 2,
    marginLeft: 2,
  },
  seprator: {
    height: 1,
    width: "90%",
    alignSelf:'center',
    backgroundColor: color.whiteHalf,
  },
  flexContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  starsContainer: {
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  starText: {
    fontSize: 23,
    fontFamily: "BrushUp",
  },
  boostContainer: {
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    width: "42%",
    backgroundColor: color.black,
    borderRadius: 8,
  },
  reedemAmount: {
    fontSize: 27,
    fontFamily: "BrushUp",
  },
  friend: {
    fontSize: 25,
    paddingHorizontal: 20,
    fontFamily: "BrushUp",
    marginTop: 20,
    color: color.white,
  },
  voucher: {
    fontSize: 22,
    fontFamily: "BrushUp",
    marginLeft: 10,
  },
  amountContainer: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    width: "40%",
    backgroundColor: "#fff",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  loyaltyText: {
    color: color.white,
    fontWeight: "500",
  },
  scanBill: {
    fontSize: 17,
    fontFamily: "BrushUp",
  },
  myOrder: {
    fontSize: 16,
    fontWeight: "600",
  },
  selectText: {
    color: "#000",
    fontFamily: fonts.hBold,
    fontSize: 14,
  },
  checkBox: {
    height: 15,
    width: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#fff",
  },
  starsSection: {
    backgroundColor: color.primaryColor,
  },
  sendButton: {
    alignSelf: 'center',
    height: 40,
    width: "42%",
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.primaryColor,
    borderRadius: 8,
    marginVertical: 30
  },
  editProfile: {
    width: '50%', 
    justifyContent: 'center', 
    alignItems: 'center'
  }
})
