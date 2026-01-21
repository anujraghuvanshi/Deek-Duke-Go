import React, { useState, useEffect } from "react"
import { View, ViewStyle, StyleSheet, Image, TouchableOpacity, BackHandler } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Wallpaper, Text } from "../../components"
import { spacing, color } from "../../theme"
import { useSelector } from "react-redux"
import { ScrollView } from "react-native-gesture-handler"
import getIcon from "../../components/utils/getIcon"
import LocationCard from "./LocationCard"
import { onCall } from "../../utils/index"

export interface FindUsProps extends NavigationInjectedProps<{}> { }

export const FindUs: React.FunctionComponent<FindUsProps> = props => {
  const branches = useSelector(state => state.branches)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)

  function handleBackButtonClick() {
    console.log("Find us ", props)
    if (props.route.params.Id === "6") {
      isLoggedIn 
        ? props.navigation.navigate("Home")
        : props.navigation.navigate("Menu");
      return true;
    }
  }
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButtonClick);
    };
  }, []);
  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"FIND US"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
      />

      <ScrollView style={{ backgroundColor: color.blackHalf /* , opacity: 0.8  */ }}>
        {branches.allBranches.map((val, index) => {
          return <LocationCard navigation={props.navigation} store={val} key={index} />
        })}
        <TouchableOpacity
          onPress={() => onCall("1524")}
          style={{ justifyContent: "center", alignItems: "center", padding: 10 }}
        >
          <Image
            resizeMode={"contain"}
            style={{ width: 50, height: 50, tintColor: "red" }}
            source={getIcon("callRed")}
          />
          <TouchableOpacity
            onPress={() => {
              onCall("1524")
            }}
          >
            <Text style={{ color: "red", fontSize: 40, padding: 10, fontFamily: "BrushUp" }}>
              DELiVERY HOTLINE
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[6],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
})
