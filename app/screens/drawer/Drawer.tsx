import React, { Component } from "react"
import { Text, View, Image, StyleSheet, TouchableOpacity, Linking, BackHandler } from "react-native"
import { color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import { ScrollView } from "react-native-gesture-handler"
import { socialUrls } from "../../components/utils/appConstants"
import DrawerItem from "./DrawerItem"
import { connect } from "react-redux"

interface Props {
  navigation?: any
  isLoggedIn: any
  userProfile: any
}

let iAmActive = ""

// Set BOOL true/false to show/hide Loyalty in menu.
const doesIncludeLoyalty = true;

let Food = [
  {
    route: "Menu",
    label: "Menu",
    id: "1",
  },
  {
    route: "MyOrders",
    label: "My Orders",
    id: "2",
  },
  {
    route: "Favourite",
    label: "Favorites",
    id: "3",
  },
  {
    route: "Notifications",
    label: "Notifications",
    id: "4",
  },
  {
    route: "Loyality",
    label: "Loyalty",
    id: "8",
  },
  {
    route: "VouchersList",
    label: "Vouchers",
    id: "8",
  },
]

const Info = [
  {
    route: "About",
    label: "About",
    id: "5",
  },
  {
    route: "FindUs",
    label: "Find Us",
    id: "6",
  },
  {
    route: "WeAreListening",
    label: "We're Listening",
    id: "7",
  },

  {
    route: false,
    label: "Logout",
  },
]

class Drawer extends Component<Props> {
  constructor(props: Props) {
    super(props)

    this.state = {
      activeRoute: "",
    }

    // This will Hide loyalty menu if not enabled to show.
    if(!doesIncludeLoyalty) {
      Food = Food.filter(item => item.route != "Loyality") 
    }

  }
  getActiveRoute = () => {
    const {
      navigation: { state },
    } = this.props

    if (state?.routes) {
      if (state.routes[0].hasOwnProperty("state")) {
        iAmActive = state.routes[0].state.routes[state.routes[0].state.routes.length - 1].name
      }
    }
  }

  decideActive = (routeName: string) => {
    return iAmActive === routeName
      ? { color: color.primaryColor, fontWeight: "bold" }
      : { color: color.white }
  }

  isActive = (routeName: string) => {
    return iAmActive === routeName
  }
  render() {
    this.getActiveRoute()
    const {
      navigation: { navigation },
      isLoggedIn,
    } = this.props

    return (
      <View style={{ flex: 1, backgroundColor: "#222225" }}>
        <ScrollView>
          <View style={style.superParantContainer}>
            <View style={[style.avtarContainer, !isLoggedIn ? {borderBottomColor: color.gray,borderBottomWidth: 1}: {}]}>
              <TouchableOpacity
                onPress={() => navigation.navigate(isLoggedIn ? "EditProfile" : "Login")}
              >
                <Image
                  style={style.avtarImage}
                  source={
                    //@ts-ignore
                    this.props.isLoggedIn && this.props.userProfile
                      ? { uri: this.props.userProfile.Photo }
                      : getIcon("profileMale")
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate(isLoggedIn ? "EditProfile" : "Login")}
              >
                <Text style={[style.editProfileLabel]}>
                  {isLoggedIn ? "Edit Profile" : "Log In"}
                </Text>
              </TouchableOpacity>
            </View>

            {isLoggedIn && <TouchableOpacity style={style.padd}>
              <DrawerItem
                onPress={() => {
                  navigation.navigate('Home')
                }}
                label={'Home'}
                isActive={this.isActive('Home')}
              />
            </TouchableOpacity>}


            <View style={style.padd}>
              <Text style={[style.menuMainLabelText, { paddingLeft: 30 }]}>Food</Text>

              {Food.map((val, index) => {
                return (
                  <DrawerItem
                    key={index}
                    onPress={() => {
                      if (val.route == "Menu") {
                        navigation.navigate(val.route)
                        console.log("ROUTE", val.route)
                      } else {
                        navigation.navigate(isLoggedIn ? val.route : "Login", { Id: val.id })
                        console.log("ROUTE", val.route)
                      }
                    }}
                    label={val.label}
                    isActive={this.isActive(val.route)}
                  />
                )
              })}
            </View>

            <View style={style.padd}>
              <Text style={[style.menuMainLabelText, { paddingLeft: 30 }]}>Friends</Text>
              <View
                style={{
                  justifyContent: "flex-start",
                  alignItems: "center",
                  flexDirection: "row",
                  width: "100%",
                  paddingLeft: 30,
                  height: 50,
                }}
              >
                <Text style={[style.menuItem, { paddingTop: 0, fontWeight: "700" }]}>
                  Social Media
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    alignContent: "center",
                    height: 50,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(socialUrls[0].facebook)
                    }}
                  >
                    <Image style={style.socialIcon} resizeMode={"contain"} source={getIcon("fb")} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(socialUrls[1].instagram)
                    }}
                    style={{ overflow: "hidden" }}
                  >
                    <Image
                      style={[
                        style.socialIcon,
                        {
                          borderRadius: 20,
                        },
                      ]}
                      resizeMode={"contain"}
                      source={getIcon("insta")}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(socialUrls[2].twitter)
                    }}
                  >
                    <Image
                      style={style.socialIcon}
                      resizeMode={"contain"}
                      source={getIcon("twitter")}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={[style.padd, { borderBottomWidth: 0 }]}>
              <Text style={[style.menuMainLabelText, { paddingLeft: 30 }]}>Info</Text>

              {Info.map((val, index) => {
                return (
                  <DrawerItem
                    navigation={navigation}
                    isLoggedIn={isLoggedIn}
                    key={index}
                    onPress={() => {
                      if (val.route) navigation.navigate(val.route, { Id: val.id })
                      else BackHandler.exitApp()
                    }}
                    label={val.label}
                    isActive={val.route ? this.isActive(val.route) : val.route}
                  />
                )
              })}
            </View>
          </View>
        </ScrollView>
      </View>
    )
  }
}
const mapStateToProps = (state, ownProps) => {
  return {
    isLoggedIn: state.auth.isLoggedIn,
    userProfile: state.auth.userProfile,
  }
}
export default connect(mapStateToProps, {})(Drawer)

const style = StyleSheet.create({
  padd: {
    paddingTop: 10,
    marginTop: 10,
    borderColor: color.gray,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  menuItem: {
    color: color.white,
    fontSize: 15,
  },
  menuMainLabelText: {
    color: color.primary,
    fontSize: 20,
    fontFamily: "BrushUp",
  },
  avtarContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    // borderBottomColor: color.gray,
    // borderBottomWidth: 1,
  },
  avtarImage: {
    borderWidth: 2,
    borderRadius: 100,
    height: 150,
    width: 150,
  },
  editProfileLabel: {
    padding: 10,
    color: color.white,
    fontSize: 12,
  },
  superParantContainer: {
    backgroundColor: "#222225",
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
    paddingTop: 50,
  },
  socialIcon: {
    width: 30,
    height: 30,
    marginLeft: 10,
    marginTop: 10,
  },
  menuItemsContainer: {
    flex: 1,
    paddingTop: 30,
    paddingLeft: 30,
    paddingBottom: 30,
    borderColor: color.gray,
    borderBottomWidth: 1,
  },
})
