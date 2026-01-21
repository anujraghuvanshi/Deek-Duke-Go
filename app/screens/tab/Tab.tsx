import React, { useState, useEffect } from "react"
import {
  TextStyle,
  View,
  ViewStyle,
  Platform,
  StyleSheet,
  Text,
  ImageBackground,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { spacing, color } from "../../theme"
import Combination from "../menu/main-menu/combination/Combination"
import { ItemDetail } from "../menu/detail/ItemDetail"
import { Wallpaper, Header } from "../../components"
import DeviceInfo from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"
import { addItemToCart, getItemFav } from "../../redux/actions"
import { Tabs, Tab, ScrollableTab, TabHeading } from "native-base"
import EmptyCard from "../../components/empty/EmptyCard"
import { AppEventsLogger } from "react-native-fbsdk"
import { analyticEvents } from "../../utils"

let hasNotch = DeviceInfo.hasNotch()

export interface TabProps extends NavigationInjectedProps<{}> { }

const MenuTabs: React.FunctionComponent<TabProps> = props => {
  const cateGoryItems = useSelector(state => state.menu.categories)
  const cartCount = useSelector(state => state.cart.cartCount)
  const allMenuItems = useSelector(state => state.menu.menuItemByCategory)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const dispatch = useDispatch()
  const [showDetails, setShowDetails] = useState<boolean>(false)
  const [selectedTabIndex, setselectedTabIndex] = useState()
  const [imageToZoom, setImageToZoom] = useState("")
  const [itemName, setitemName] = useState("")
  const [activeIndex, setActiveIndex] = useState(props.route.params.selectTab)
  useEffect(() => {
    dispatch(getItemFav())
  }, [])

  // console.log("AppEventsLogger", AppEventsLogger)
  console.log("ITEM NAME +++ ++++++ ++++++", itemName)
  return (
    <View style={FULL}>
      <Wallpaper />

      <Header
        onLeftPress={() => props.navigation.goBack()}
        leftIcon={"back"}
        showBackIcon={true}
        showLogoImage={true}
        showOrder={true}
        style={HEADER}
        titleStyle={HEADER_TITLE}
        onOrderPress={() => {
          props.navigation.navigate("CheckOut")
        }}
        orderAmount={cartCount}
      />

      {cateGoryItems && (
        <Tabs
          prerenderingSiblingsNumber={5}
          initialPage={props.route.params.selectTab}
          onChangeTab={({ i }) => setActiveIndex(i)}
          renderTabBar={() => (
            <ScrollableTab style={{ backgroundColor: color.black, borderWidth: 0 }} />
          )}
          tabBarUnderlineStyle={styles.tabBarUnderlineStyle}
        >
          {cateGoryItems.map((val: any, index: any) => {
            const currentTabItems = allMenuItems.filter(word => word.CategoryId === val.ID)
            return (
              <Tab
                heading={
                  <TabHeading style={styles.tabStyle}>
                    <Text
                      style={[
                        styles.tabTextStyle,
                        { color: activeIndex == index ? color.primary : color.white },
                      ]}
                    >
                      {val.Label}
                    </Text>
                  </TabHeading>
                }
                key={index}
                tabStyle={styles.tabStyle}
                activeTabStyle={styles.tabStyle}
              >
                {currentTabItems && currentTabItems.length ? (
                  <>
                    <Wallpaper />

                    <Combination
                      showFav={isLoggedIn}
                      tabItems={currentTabItems || []}
                      showDetails={(imageUrl, itemName) => {
                        setShowDetails(!showDetails)
                        setImageToZoom(imageUrl)
                        setitemName(itemName)
                      }}
                      navigation={props.navigation}
                      addToCart={async (item: any, qty: number) => {
                        console.log("add card press")
                        dispatch(addItemToCart({ item, qty }))
                        analyticEvents("fb_mobile_add_to_cart")
                      }}
                    />
                  </>
                ) : (
                    <>
                      <ImageBackground
                        style={{ flex: 1 }}
                        source={require("../../components/wallpaper/bkg.png")}
                      >
                        <EmptyCard message="No Items Found" />
                      </ImageBackground>
                    </>
                  )}
              </Tab>
            )
          })}
        </Tabs>
      )}

      <ItemDetail
        url={imageToZoom}
        title={itemName}
        onClose={() => {
          setShowDetails(!showDetails)
        }}
        navigation={props.navigation}
        isVisible={showDetails}
        cartCount={cartCount}
      />
    </View>
  )
}

export default React.memo(MenuTabs)

const FULL: ViewStyle = {
  flex: 1,
  // opacity: Platform.OS == "ios" ? 0.97 : 1,
  // paddingTop: Platform.OS === 'android' ? 20 : 0

}

const HEADER: TextStyle = {
  paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
  paddingHorizontal: 5,
  width: "100%",
  backgroundColor: "#000",
}

const BOLD: TextStyle = { fontWeight: "bold" }
const HEADER_TITLE: TextStyle = {
  ...BOLD,
  fontSize: 20,
  lineHeight: 15,
  textAlign: "center",
  letterSpacing: 1.5,
}

const styles = StyleSheet.create({
  tabStyle: {
    backgroundColor: color.black,
  },
  tabBarUnderlineStyle: {
    backgroundColor: color.primary,
  },
  tabTextStyle: {
    fontFamily: "BrushUp",
    color: color.white,
    fontSize: 20,
  },
  activeTextStyle: {
    color: color.primary,
    fontSize: 20,
  },
})
