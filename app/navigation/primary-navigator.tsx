import React, { useEffect } from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Menu from "../screens/menu/Menu"
import Tab from "../screens/tab/Tab"
import MyOrders from "../screens/orders/MyOrders"
import CheckOut from "../screens/check-out/CheckOut"
import Address from "../screens/address/Address"
import {
  Login,
  WeAreListening,
  Notifications,
  Favourite,
  Vouchers,
  FindUs,
  About,
  ThankYou,
  CustomizeItem,
  Confirmation,
  LocationDetailCard,
  PersonalInformation,
  EditProfile,
  ConfirmationDineIn,
} from "../screens"
import PhoneVerification from "../screens/phone-verification/PhoneVerification"
import { Edit } from "../screens/edit-profile/Index"
import AddAddress from "../screens/address/AddAddress"
import Loyality from "../screens/Loyality"
import BoostStar from "../screens/BoostStar"
import LoyalityCorner from "../screens/LoyalityCorner"
import ScanBill from "../screens/ScanBill"
import StarRedeem from "../screens/StarRedeem"
import Orientation from "react-native-orientation-locker"
import LoyaltyDetail from "../screens/loyaltyDetail"
import SpinWheel from "../screens/spinWheel"
import AutoUpdate from "../screens/autoUpdate"
import InitialScreen from "../screens/Initial"
import VoucherList from "../screens/VoucherList"

const Stack = createNativeStackNavigator()

export function PrimaryNavigator() {
  useEffect(() => {
    Orientation.lockToPortrait()
  }, [])
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
      initialRouteName={"InitialScreen"}
      headerMode="none"
    >
      <Stack.Screen name="InitialScreen" component={InitialScreen} />
      <Stack.Screen name="Menu" component={Menu} />
      <Stack.Screen name="PhoneVerification" component={PhoneVerification} />
      <Stack.Screen name="Home" component={LoyaltyDetail} />
      <Stack.Screen name="Tab" component={Tab} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Loyality" component={Loyality} />
      <Stack.Screen name="LoyalityCorner" component={LoyalityCorner} />
      <Stack.Screen name="LoyaltyDetail" component={LoyaltyDetail} />
      <Stack.Screen name="VouchersList" component={VoucherList} />

      <Stack.Screen name="BoostStar" component={BoostStar} />
      <Stack.Screen name="ScanBill" component={ScanBill} />
      <Stack.Screen name="StarRedeem" component={StarRedeem} />
      <Stack.Screen name="WeAreListening" component={WeAreListening} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="Favourite" component={Favourite} />
      <Stack.Screen name="MyOrders" component={MyOrders} />
      <Stack.Screen name="Vouchers" component={Vouchers} />
      <Stack.Screen name="CheckOut" component={CheckOut} />
      <Stack.Screen name="Address" component={Address} />
      <Stack.Screen name="AddAddress" component={AddAddress} />
      <Stack.Screen name="FindUs" component={FindUs} />
      <Stack.Screen name="About" component={About} />
      <Stack.Screen name="ThankYou" component={ThankYou} />
      <Stack.Screen name="CustomizeItem" component={CustomizeItem} />
      <Stack.Screen name="Confirmation" component={Confirmation} />
      <Stack.Screen name="ConfirmationDineIn" component={ConfirmationDineIn} />

      <Stack.Screen name="LocationDetailCard" component={LocationDetailCard} />
      <Stack.Screen name="PersonalInformation" component={PersonalInformation} />
      <Stack.Screen name="Edit" component={EditProfile} />
      <Stack.Screen name="EditProfile" component={Edit} />
      <Stack.Screen name="SpinWheel" component={SpinWheel} />
      <Stack.Screen name="AutoUpdate" component={AutoUpdate} />
    </Stack.Navigator>
  )
}

/**
 * A list of routes from which we're allowed to leave the app when
 * the user presses the back button on Android.
 *
 * Anything not on this list will be a standard `back` action in
 * react-navigation.
 */
export const exitRoutes: string[] = ["Home"]
