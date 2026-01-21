import React, { useEffect, useMemo, useState } from "react"
import { NavigationContainer, NavigationContainerRef } from "@react-navigation/native"
import { createDrawerNavigator } from "@react-navigation/drawer"
import { PrimaryNavigator } from "./primary-navigator"
import DrawerComp from "../screens/drawer/Drawer"
import { useSelector, useDispatch } from "react-redux"
import store from "../redux/store"
import {
  getFavItems,
  getCartItems,
  getCartCount,
  getfavItemsDetail,
  getToken,
} from "../components/utils/CartSetter"
import messaging from "@react-native-firebase/messaging"
import {
  fetchCategories,
  fetchMenuItems,
  getNotifications,
  getBranches,
  getUserDetails,
  loadOrders,
  loadFavFromAsync,
  loadCartItemsFromAsync,
  loadCartCountFromAsync,
  loadFavItemDetailAsync,
  deleveryScreenDataSteps,
  setFirebaseToken,
  getHomeScreenData,
  timeInterval,
  setPushNotification,
} from "../redux/actions"
import { setFirebaseTokens } from "../components/utils/CartSetter"
import { AlertHelper } from "../components/alertHelper/AlertHelper"
import { RootNavigation as NavigationService, isReadyRef } from "./navigation-service"
import AutoUpdate from "../screens/autoUpdate"
import SplashScreen from "react-native-splash-screen"
import { Wallpaper } from "../components"
import { View, ActivityIndicator, Alert } from "react-native"
import { color } from "../theme"
import {
  getTrackingStatus,
  requestTrackingPermission,
  TrackingStatus,
} from "react-native-tracking-transparency"

const Drawer = createDrawerNavigator()
const AppDraweNav = () => {
  const dispatch = useDispatch()
  const cateGoryItems = useSelector(state => state.menu.categories)
  /*enabling gesture if user is logged in*/
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const ForceUpdate = useSelector(state => state.settings.ForceUpdate)
  // const ForceUpdate = true
  console.log("Force Update", ForceUpdate)

  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    trackingTrnsprncyPrmission()

    setTimeout(() => {
      dispatch(setPushNotification())
    }, 5000)
    dispatch(getHomeScreenData())
    SplashScreen.hide()
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  const trackingTrnsprncyPrmission = async () => {
    const trackingStatus = await getTrackingStatus()
    if (
      trackingStatus === "authorized" ||
      trackingStatus === "unavailable" ||
      trackingStatus === "denied"
    ) {
      console.log("trackingStatus*************************** " + trackingStatus)
    } else {
      console.log("trackingStatus &&&&&&&&&&&&&&&&&&&&&&& " + trackingStatus)
      try {
        const status = await requestTrackingPermission()
        console.log("99999999999999999999999999 " + status)
      } catch (e) {
        Alert.alert("Error", e?.toString?.() ?? e)
      }
    }
  }

  useMemo(async () => {
    requestUserPermission()
    let token = getToken()

    token.then(tokenData => {
      /*load data from asyn storage also*/
      if (cateGoryItems.length < 1) {
        dispatch(fetchCategories())
        dispatch(fetchMenuItems())
        dispatch(getBranches())
        if (isLoggedIn) {
          dispatch(getNotifications())
          dispatch(getUserDetails())
          dispatch(loadOrders())
          dispatch(deleveryScreenDataSteps())
          // dispatch(getFcm())

          const fav = getFavItems()

          const favItemsDetail = getfavItemsDetail()

          favItemsDetail.then(data => {
            dispatch(loadFavItemDetailAsync(data ? JSON.parse(data) : []))
          })
          fav.then(data => {
            //@ts-ignore
            dispatch(loadFavFromAsync(data ? JSON.parse(data) : []))
          })
        }

        const cartItems = getCartItems()
        cartItems.then(data => {
          if (data) {
            dispatch(loadCartItemsFromAsync(data))
          }
        })

        const cartCount = getCartCount()
        cartCount.then(data => {
          dispatch(loadCartCountFromAsync(data ? JSON.parse(data) : 0))
        })
      }
    })
  }, [isLoggedIn])

  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission()
  }
  React.useEffect(() => {
    return () => {
      isReadyRef.current = false
    }
  }, [])
  useEffect(() => {
    messaging()
      .getToken()
      .then(token => {
        dispatch(setFirebaseToken(token))
        // Alert.alert("firebase token " + token)
        console.log("fffffffff" + token)
        setFirebaseTokens(token)
      })
  }, [])

  useEffect(() => {
    // const { cancelInterval } = store.getState().settings
    // clearInterval(0)
    // store.dispatch(timeInterval(0))
    messaging().onMessage(async remoteMessage => {
      // console.log("onMessage>>>>>>>>>>>>>>>>>>>>>>>.", remoteMessage)
      AlertHelper.show("success", remoteMessage.notification.title, remoteMessage.notification.body)
    })

    // Assume a message-notification contains a "type" property in the data payload of the screen to open
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        "Notification caused app to open from background state:",
        remoteMessage,
        remoteMessage.notification,
        "REFCURRENT>>>>>>>>>>>",
        isReadyRef.current,
        NavigationService.getRootState(),
      )
      setTimeout(() => {
        if (isReadyRef.current) {
          NavigationService.navigate(remoteMessage.data.screen_redirect, {})
        } else if (remoteMessage.data.title === "Fresh news") {
          store.dispatch(timeInterval(0))
          NavigationService.navigate("MyOrders", {})
        }
        // setLoading(false)
      }, 1500)
      // NavigationService.navigate("Home", {})
      // remoteMessage.data.screen_redirect
    })

    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            "Notification caused app to open from quit state:",
            remoteMessage,
            remoteMessage.notification,
            "REFCURRENT>>>>>>>>>>",
            isReadyRef.current,
            NavigationService.getRootState(),
          )
          setTimeout(() => {
            if (isReadyRef.current) {
              NavigationService.navigate(remoteMessage.data.screen_redirect, {})
            }
            // setLoading(false)
          }, 1500)
          // NavigationService.navigate("Home", {})

          // setInitialRoute(remoteMessage.data.type) // e.g. "Settings"
        }
      })
    // }
  }, [])

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: color.black50 }}>
        <Wallpaper />
        <View style={{ flex: 1, justifyContent: "center", alignSelf: "center" }}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      </View>
    )
  }

  if (ForceUpdate) {
    return <AutoUpdate />
  } else {
    return (
      <Drawer.Navigator
        sceneContainerStyle={{ backgroundColor: "#000" }}
        drawerContent={props => <DrawerComp navigation={{ ...props }} />}
      >
        <Drawer.Screen name="AppDraweNav" component={PrimaryNavigator} />
      </Drawer.Navigator>
    )
  }
}

export const RootNavigator = React.forwardRef<
  NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>
>((props, ref) => {
  console.log(">>>>>>>>>>>>>>>>>>>>>>>>>", ref)
  return (
    <NavigationContainer
      {...props}
      ref={ref}
      onReady={() => {
        isReadyRef.current = true
      }}
    >
      <AppDraweNav />
    </NavigationContainer>
  )
})

RootNavigator.displayName = "RootNavigator"
