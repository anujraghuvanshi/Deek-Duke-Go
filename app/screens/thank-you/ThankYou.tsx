import React, { useEffect, useState } from "react"
import { View, ViewStyle, Image, StyleSheet, Platform, Alert } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { ScrollView } from "react-native-gesture-handler"
import getIcon from "../../components/utils/getIcon"
import BottomButton from "../../components/button/BottomButton"
import DeviceInfo from "react-native-device-info"
import {
  loadOrders,
  emptyCart,
  setSelectedInstruction,
  setSpecialInstruction,
  LoyalityDetail,
} from "../../redux/actions"
import { useSelector, useDispatch } from "react-redux"
import HeaderTop from "../../components/header/HeaderTop"
import { fonts } from "../../theme/fonts"
import { WebView } from "react-native-webview"
import { SafeAreaView } from "react-native-safe-area-context"
import get from "lodash.get"
import { AndroidBackHandler } from "../../components/AndroidBackHandler"
import moment from 'moment'

var hasNotch = DeviceInfo.hasNotch()

export interface ThankYouProps extends NavigationInjectedProps<{}> { }

export const ThankYou: React.FunctionComponent<ThankYouProps> = props => {
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
  const dispatch = useDispatch()
  const newOrderDetails = useSelector(state => state.orders.newOrderDetails)
  const dineInOrderData = useSelector(state => state.loyality.dineInOrderData)
  const scanData = useSelector(state => state.loyality.scanData)
  const [delivery, setdelivery] = useState(props.route.params.DeliveryTime)
  const [orderFor] = useState(props.route.params.orderFor)
  const [isWeb, setIsWeb] = useState(false)
  const [status, setStatus] = useState("")
  const [paymentUrl, setPaymentUrl ] = useState('')


  useEffect(() => {

    if(orderFor == 'dineIn' && Object.keys(dineInOrderData).length) {
      if (dineInOrderData.data.URL) {
        setPaymentUrl(dineInOrderData.data.URL)
      }
    }
    
    if(Object.keys(newOrderDetails).length) {

      if (newOrderDetails.PaymentURL) {
        setPaymentUrl(newOrderDetails.PaymentURL)
      }
      setStatus(newOrderDetails.PaymentStatus)
    }
  }, [])

  // Set the Webview to open
  useEffect(() => {

    if(paymentUrl) setIsWeb(true)
    
    return() => {}
  }, [paymentUrl])

  const formatDate = currentDate => {
    const date = new Date(currentDate)
    const _date = new Date(date)
    const deliveryDateTime = new Date(_date.getTime())
    return `${deliveryDateTime.toLocaleString(
      "en-US",
      options,
    )} ${deliveryDateTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`
  }

  const onNavigationStateChange = webViewState => {
    if (
      webViewState.url.includes("failed") ||
      webViewState.url.includes("fail") ||
      webViewState.url.includes("ERROR")
    ) {
      setStatus("Failed")
      props.navigation.goBack()
      alert("sorry! Payment failed")
    }

    if (webViewState.url.includes("success")) {
      setStatus("Success")
      setIsWeb(false)
      dispatch(emptyCart())
      dispatch(setSelectedInstruction([]))
      dispatch(setSpecialInstruction(""))
      dispatch(LoyalityDetail())
    }
  }

  const onBackPress = () => {
    return true
  }

  if (isWeb) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
        <WebView
          style={{ flex: 1, overflow: "hidden" }}
          source={{ uri: paymentUrl }}
          onNavigationStateChange={onNavigationStateChange}
          startInLoadingState={true}
        />
      </SafeAreaView>
    )
  } else {
    return (
      <AndroidBackHandler onBackPress={onBackPress}>
        <View forceInset={{ top: "always" }} style={FULL}>
          <Wallpaper />

          <HeaderTop
            onRightIconPress={() => {
              props.navigation.navigate("Menu")
            }}
            centerText={"Thank you"}
            showCenter={true}
            showLeft={false}
            showRightIcon={true}
            containerStyle={style.header}
          />

          <ScrollView>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                paddingTop: 20,
                paddingBottom: 20,
              }}
            >
              <Image
                resizeMode="contain"
                style={{ width: 100, height: 100 }}
                source={getIcon("thankyou")}
              />
              <Text
                style={[
                  style.fontFam,
                  {
                    fontSize: 18,
                    color: color.primaryColor,
                    paddingTop: 10,
                    fontFamily: fonts.hBold,
                  },
                ]}
              >
                THANK YOU!
              </Text>
              <Text style={[style.fontFam, { fontSize: 12, fontFamily: fonts.mRegular }]}>
                Your order has been {status ? status : "received"}
              </Text>
            </View>
            <View style={{ paddingHorizontal: 10, backgroundColor: color.darkGray }}>
              <View
                style={{
                  padding: 10,
                  borderBottomWidth: 1,
                  borderBottomColor: color.white,
                }}
              >
                <Text style={[style.fontFam, { fontSize: 15, fontFamily: fonts.hLight }]}>
                  Confirmation number
                </Text>
                <Text style={[style.fontFam, { fontSize: 15, fontFamily: fonts.hBold }]}>
                  {orderFor == 'dineIn' ? scanData.OrderId : newOrderDetails.OrderId}
                </Text>
              </View>
              <View
                style={{
                  padding: 10,
                }}
              >
                <Text style={[style.fontFam, { fontSize: 15, fontFamily: fonts.hLight }]}>
                  Your order will be delivered on
                </Text>
                <Text style={[style.fontFam, { fontSize: 15, fontFamily: fonts.hBold }]}>
                  {/* {formatDate(delivery)} */}
                  {moment(delivery).format('llll')}
                </Text>
              </View>
            </View>
          </ScrollView>
          <BottomButton
            onPress={() => {
              dispatch(loadOrders())
              props.navigation.navigate("MyOrders")
            }}
            label={"DONE"}
          />
        </View>
      </AndroidBackHandler>
    )
  }
}

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}

const style = StyleSheet.create({
  header: {

    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
    width: "100%",
    height: 60,
    backgroundColor: color.black,
    alignSelf: 'center'
  },
  fontFam: {
    fontFamily: "Helvetica",
  },
})
