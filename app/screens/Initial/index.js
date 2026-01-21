import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StackActions } from '@react-navigation/native';
import { useSelector } from "react-redux"
import { Wallpaper } from '../../components'
import { color } from "../../theme"
import { getUserData } from "../../components/utils/CartSetter"

const InitialScreen = (props) => {
 
	useEffect(() => {
    const userData = getUserData("userDetail")
    userData.then(data => {
      if (data) {
        props.navigation.dispatch(
          StackActions.replace("Home"),
        );
      }else{
        props.navigation.dispatch(
          StackActions.replace("Menu"),
        );
      }
    })
	}, [])

	return (
    <View style={{ flex: 1, backgroundColor: color.black50 }}>
      <Wallpaper />
      <View style={{ flex: 1, justifyContent: "center", alignSelf: "center" }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    </View>
	)
}

export default InitialScreen
