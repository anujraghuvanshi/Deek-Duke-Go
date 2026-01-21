import React, { useEffect } from "react"
import { View, ViewStyle, StyleSheet, Platform, ScrollView, BackHandler, SafeAreaView } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import NotificationCard from "./NotificationCard"
import DeviceInfo from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"
import { getNotifications, confirmShared } from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import EmptyCard from "../../components/empty/EmptyCard"

let hasNotch = DeviceInfo.hasNotch()

export interface NotificationsProps extends NavigationInjectedProps<{}> { }

export const Notifications: React.FunctionComponent<NotificationsProps> = props => {
  const notifications = useSelector(state => state.notifications)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getNotifications())
  }, [])
  function handleBackButtonClick() {
    if (props.route.params.Id === "4") {
      props.navigation.navigate("Home");
      return true;
    }
  }
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButtonClick);
    };
  }, []);
  const onButtonPress = (e, status) => {
    console.log("e>>>>>>>", e,)

    let operationType =
      e.VoucherCode === null || e.VoucherCode === "" ? "transfer_amount" : "transfer_voucher"

    console.log("operationType", operationType)

    dispatch(
      confirmShared({
        OperationId: e.OperationId,
        OperationType: operationType,
        Status: status,
      }),
    )
  }

  console.log("notifications.allNotifications", notifications.allNotifications)

  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"Notifications"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />

      <Loading isLoadings={notifications.notificationLoader} />

      {notifications.allNotifications.length ? (
        <ScrollView style={CONTAINER} preset="scroll" backgroundColor={color.blackHalf}>
          {notifications.allNotifications.map((val, index) => {
            return <NotificationCard notification={val} key={index} onConfirm={onButtonPress} />
          })}
          <SafeAreaView />
        </ScrollView>
      ) : (
          <View style={style.emptyContainer}>
            <EmptyCard message={"No Notifications"} />
          </View>
        )}
    </View>
  )
}

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}
const CONTAINER: ViewStyle = {
  padding: 10,
}
const style = StyleSheet.create({
  header: {
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    backgroundColor: color.black,
    height: 80,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontFamily: "Montserrat-Bold",
  },
})
