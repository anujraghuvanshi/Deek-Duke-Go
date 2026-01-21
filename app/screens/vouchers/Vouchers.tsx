import React, { useState } from "react"
import {
  TextStyle,
  View,
  ViewStyle,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Screen, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { ScrollView } from "react-native-gesture-handler"
import VoucherCard from "./VoucherCard"
import { ScrollableTabView, ScrollableTabBar } from "@valdio/react-native-scrollable-tabview"
import EmptyCard from "../../components/empty/EmptyCard"
import { hasNotch } from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"

const FULL: ViewStyle = { flex: 1, backgroundColor: color.black50 }
const CONTAINER: ViewStyle = {
  backgroundColor: color.transparent,
  padding: 10,
  justifyContent: "center",
  //alignContent: 'center',
  alignItems: "flex-start",
  //flex: 1,
}
const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
})
export interface VouchersProps extends NavigationInjectedProps<{}> {}

export const Vouchers: React.FunctionComponent<VouchersProps> = props => {
  //const goBack = React.useMemo(() => () => props.navigation.goBack(null), [props.navigation])
  const entireState = useSelector(state => state)
  const dispatch = useDispatch()
  const [vouchers] = useState(entireState.auth.userDetails.vouchers || [])
  /* const orders = [
    {
      id: "1",
      title: "DD Marketting Vouchers",
      amount: "3000",
      validTill: "3/18/20",
      voucherKey: "DMKWSZTXESE",
    },
    {
      id: "2",
      title: "DD Marketting Vouchers",
      amount: "12300",
      validTill: "3/18/20",
      voucherKey: "DMKWSZTXESE",
    },
    {
      id: "3",
      title: "DD Marketting Vouchers",
      amount: "11271",
      validTill: "3/18/20",
      voucherKey: "DMKWSZTXESE",
    },
    {
      id: "4",
      title: "DD Marketting Vouchers",
      amount: "11271",
      validTill: "3/18/20",
      voucherKey: "DMKWSZTXESE",
    },

    {
      id: "5",
      title: "DD Marketting Vouchers",
      amount: "11271",
      validTill: "3/18/20",
      voucherKey: "DMKWSZTXESE",
    },
  ]
    */

  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"My Vouchers"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        // showBackIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
        showMnuIcon={true}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
      />
      <ScrollView style={{ backgroundColor: color.black, opacity: 0.5 }}>
        <ScrollableTabView
          style={{
            marginTop: 0,
            backgroundColor: color.black,
          }}
          initialPage={1}
          page={1}
          tabBarUnderlineStyle={{ backgroundColor: color.primaryColor }}
          tabBarTextStyle={{ fontFamily: "BrushUp", fontSize: 20 }}
          tabBarActiveTextColor={color.primaryColor}
          tabBarInactiveTextColor={color.white}
          renderTabBar={() => <ScrollableTabBar style={{ borderBottomWidth: 0 }} />}
        >
          {["EARNED", "REDEEMED", "EXPIRED"].map((val: any, index: any) => {
            return (
              <ScrollView key={index} tabLabel={val.toUpperCase()}>
                <Wallpaper></Wallpaper>
                {!vouchers ? (
                  <EmptyCard message={"No Vouchers"} />
                ) : (
                  vouchers.map((val, index) => {
                    return <VoucherCard voucherItem={val} key={index} />
                  })
                )}
              </ScrollView>
            )
          })}
        </ScrollableTabView>
      </ScrollView>
    </View>
  )
}
