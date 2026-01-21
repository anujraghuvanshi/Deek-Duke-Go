import { useEffect, useRef } from "react"
import { BackHandler, Alert } from "react-native"
import { NavigationContainerRef, StackActions } from "@react-navigation/native"
import getActiveRouteName from "./get-active-routename"
import { props } from "ramda"


export function useBackButtonHandler(
  ref: React.RefObject<NavigationContainerRef>,
  canExit: (routeName: string) => boolean,
) {
  const canExitRef = useRef(canExit)

  // useEffect(() => {
  //   canExitRef.current = canExit
  // }, [canExit])
  // function handleBackButtonClick() {
  //   const routeName = getActiveRouteName(navigation.getRootState())
  //   if (routeName !== "Home")
  //     props.navigation.navigate("Home");
  //   return true;
  // } 
  // useEffect(() => {
  //   BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
  //   return () => {
  //     BackHandler.removeEventListener('hardwareBackPress', handleBackButtonClick);
  //   };
  // }, []);
  useEffect(() => {
    // We'll fire this when the back button is pressed on Android.
    const onBackPress = () => {
      const navigation = ref.current
      // console.log("navigation back",getActiveRouteName(navigation.getRootState()));

      // if (navigation == null) {
      //   return false
      // }

      // grab the current route


      const routeName = getActiveRouteName(navigation.getRootState())
      if (routeName === "Home") {
        Alert.alert("Hold on!", "Are you sure you want to Exit?", [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ]);
        return true;

      }
      // else {
      //   console.log("BACK HANDLE HOME ")
      //   handleBackButtonClick()
      // }

      // are we allowed to exit?
      // if (canExitRef.current(routeName)) {
      //   // let the system know we've not handled this event
      //   return false
      // }

      // // we can't exit, so let's turn this into a back action
      // if (navigation.canGoBack()) {
      //   navigation.goBack()

      //   return true
      // }

      return false
    }

    // Subscribe when we come to life
    BackHandler.addEventListener("hardwareBackPress", onBackPress)

    // Unsubscribe when we're done
    return () => BackHandler.removeEventListener("hardwareBackPress", onBackPress)
  }, [ref])
}
