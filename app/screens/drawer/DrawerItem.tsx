import React, { Component } from "react"
import { Text, View, TouchableOpacity, ImageBackground, StyleSheet, Alert } from "react-native"
import getIcon from "../../components/utils/getIcon"
import { color } from "../../theme"
import { connect } from "react-redux"
import { clearAsyncStorage } from "../../components/utils/CartSetter"
import { logoutUser, resetFav } from "../../redux/actions"
import messaging from "@react-native-firebase/messaging"

interface Props {
  isActive?: boolean
  onPress?: () => void
  label?: string
  navigation?: any
}

class DrawerItem extends Component<Props> {
  logout = () => {
    Alert.alert(
      "Logout",
      "Are you sure want to logout?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        { text: "OK", onPress: () => this.onLogout() },
      ],
      { cancelable: false },
    )
  }

  onLogout = async () => {
    await clearAsyncStorage()
    this.props.logoutUser()
    this.props.resetFav()
    // await messaging().deleteToken()

    this.props.navigation.reset({
      index: 0,
      routes: [{name: 'Menu'}],
    });

    this.props.navigation.navigate("Login")
  }

  render() {
    const { isActive, label, onPress, isLoggedIn } = this.props
    return (
      <View>
        <TouchableOpacity
          onPress={label === "Logout" ? this.logout : onPress}
          style={[
            style.padd,
            {
              flexDirection: "row",
              paddingTop: 0,
            },
          ]}
        >
          {isActive ? (
            <ImageBackground
              style={{
                height: 30,
                width: "95%",
                flexDirection: "row",
                alignItems: "center",
                alignContent: "flex-start",
              }}
              source={getIcon("activeMenu")}
            >
              <Text style={[style.menuItem, { paddingLeft: 30 }]}>{label} </Text>
            </ImageBackground>
          ) : (
            <Text style={[style.menuItem, { paddingLeft: 30 }]}>
              {label === "Logout" && !isLoggedIn ? "" : label}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    )
  }
}
const style = StyleSheet.create({
  padd: { paddingTop: 15, marginTop: 15 },
  menuItem: {
    color: color.white,
    fontSize: 15,
    fontWeight: "700",
  },
})

export default connect(null, { logoutUser, resetFav })(DrawerItem)
