import React, { useEffect, useState, useMemo } from "react"
import { TextStyle, View, ViewStyle, Platform, RefreshControl, ScrollView, Image } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import FoodCard from "./FoodCard"
import Bottom from "../../components/bottom/Bottom"
import { getUserData } from "../../components/utils/CartSetter"
import DeviceInfo from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"
import {
  setUserData,
  fetchCategories,
  getHomeScreenData,
  LoyalityDetail,
  PromoText,
  PromoCode,
} from "../../redux/actions"
import BannerModal from "../../components/BannerModal"
import get from "lodash.get"
import EmptyCard from "../../components/empty/EmptyCard"
import { useIsFocused } from "@react-navigation/native"
import { analyticEvents } from "../../utils"
let hasNotch = DeviceInfo.hasNotch()
export interface MenuProps extends NavigationInjectedProps<{}> { }
const Menu: React.FunctionComponent<MenuProps> = props => {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const cartCount = useSelector(state => state.cart.cartCount)
  const [allMenuItems, setAllMenuItems] = useState([])
  const cateGoryItems = useSelector(state => state.menu.categories)
  const Banners = useSelector(state => state.settings.Banners)
  const dispatch = useDispatch()
  const [isVisible, setIsVisible] = useState(false)
  const [activeDotIndex, setActiveDot] = useState(0)
  const [onRefresh, setOnRefresh] = useState(false)
  const { route } = props
  const AllDATA = useSelector(state => state)

  useEffect(() => {
    // const str = "a!@#$%^&*bc's test#@s";
    // console.log(str.replace(/[^a-zA-Z ]/g, ""))
    setActiveDot(0)
    dispatch(PromoText({ code: '' }), PromoCode(''))
  }, [useIsFocused()])

  useEffect(() => {
    if (get(route, "params.courosel")) {
      setTimeout(() => {
        getBannersData()
        dispatch(getHomeScreenData())
      }, 2000)
    }
  }, [get(route, "params.courosel")])

  const getBannersData = () => {
    // dispatch(getHomeScreenData())
    dispatch(LoyalityDetail())
    setIsVisible(true)

  }

  useEffect(() => {
    const userData = getUserData("userDetail")
    userData.then(data => {
      if (data) {
        setTimeout(() => {
          getBannersData()
        }, 3000)
      }
    })
  }, [])

  useMemo(() => {
    const userData = getUserData("userDetail")

    userData.then(data => {
      if (data) {
        dispatch(setUserData({ data }))
      }
    })
  }, [])

  useEffect(() => {
    async function userInfo() {
      const userData = await getUserData("userDetail")
      if (!userData) {
        props.navigation.navigate("Login")
      }
    }
    userInfo()
  }, [])

  useMemo(() => {
    if (allMenuItems.length < 1) {
      setAllMenuItems(cateGoryItems)
    }
  }, [cateGoryItems])
  console.log("CART COUNT", AllDATA)
  return (
    <React.Fragment>
      <View style={FULL}>
        <Wallpaper />
        <Header
          showLogoImage={true}
          showOrder={true}
          leftIcon={"back"}
          showMnuIcon
          onMenuPress={() => {
            props.navigation.openDrawer()
          }}
          style={HEADER}
          onOrderPress={() => {
            props.navigation.navigate("CheckOut")
          }}
          orderAmount={cartCount}
          titleStyle={HEADER_TITLE}
        />

        <View style={menuTextContainer}>
          <Text style={menuTextStyle}> Menu </Text>
          <View
            style={{ height: 3, width: "16%", backgroundColor: color.primaryColor, marginLeft: 14 }}
          />
        </View>

        <ScrollView
          style={CONTAINER}
          refreshControl={
            <RefreshControl
              refreshing={onRefresh}
              onRefresh={() => {

                setOnRefresh(true)
                dispatch(fetchCategories())
                setTimeout(() => {
                  setOnRefresh(false)
                }, 1000)
              }}
            />
          }
        >
          {allMenuItems.length ? (
            allMenuItems.map((item, index) => (
              <FoodCard
                itemIndex={index}
                onFoodClick={key => {
                  props.navigation.navigate("Tab", { selectTab: key })
                  analyticEvents("fb_mobile_content_view")
                }}
                navigation={props.navigation}
                data={item}
                key={index}
              />
            ))
          ) : (
              <EmptyCard message="No Menu Found" />
            )}
        </ScrollView>
        {Banners.length && isVisible ? (
          <BannerModal
            visible={isVisible}
            data={Banners}
            onClose={() => setIsVisible(false)}
            activeDotIndex={activeDotIndex}
            setIndex={i => setActiveDot(i)}
          />
        ) : null}
        <Bottom
          // disabled={!isLoggedIn}
          onClickLogin={() => props.navigation.navigate(isLoggedIn ? "ScanBill" : "Login")}
        />
      </View>
    </React.Fragment>
  )
}

export default Menu

const FULL: ViewStyle = {
  flex: 1,
  // paddingTop: Platform.OS === 'android' ? 20 : 0
}
const CONTAINER: ViewStyle = {
  backgroundColor: color.blackHalf,
}
const HEADER: TextStyle = {
  paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
  width: "100%",
  backgroundColor: "#000",
}

const BOLD: TextStyle = {
  fontWeight: "bold",
}
const HEADER_TITLE: TextStyle = {
  ...BOLD,
  fontSize: 20,
  lineHeight: 15,
  textAlign: "center",
  letterSpacing: 1.5,
}
const menuTextContainer: ViewStyle = {
  backgroundColor: "#000",
  paddingTop: 15,
  justifyContent: "center",
  alignItems: "flex-start",
}
const menuTextStyle: TextStyle = {
  fontSize: 25,
  color: color.primaryColor,
  fontFamily: "BrushUp",
  paddingHorizontal: 12,
}
