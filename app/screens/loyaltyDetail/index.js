import React, { useState, useEffect, useMemo} from "react"
import { View, Image, TouchableOpacity, ImageBackground} from "react-native"
import styles from "./styles"
import { Header, Wallpaper, Text } from "../../components"
import BGImg from "../../components/bgImg/BGImg"
import LoyaltyCornTxtSect from "../../components/loyaltyCornTxtSect/LoyaltyCornTxtSect"
import getIcon from "../../components/utils/getIcon"
import BottomButton from "../../components/button/BottomButton"
import { useDispatch, useSelector } from "react-redux"
import {
  loyaltyCorner,
  LoyalityDetail,
  setUserData,
  getHomeScreenData
} from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import ContactModal from "../../components/ContactModal"
import get from "lodash.get"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import VoucherCard from "../../components/VoucherCard"
import { getContacts } from "../../utils/index"
import formatMoney from "../../utils/moneyFormat"
import { getUserData, getToken } from "../../components/utils/CartSetter"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { check, PERMISSIONS, RESULTS, request, openSettings } from "react-native-permissions"
import { spacing } from "../../theme"

const _settings = () => {
  openSettings().catch(() => console.warn("cannot open settings"))
}
var arrayholder = []

const LoyalityDetailScreen = ({ navigation, Id }) => {
  const dispatch = useDispatch()
  const isLoadig = useSelector(state => state.loyality.isLoading)
  const isVoucherLoading = useSelector(state => state.loyality.isVoucherLoading)
  const loyalityDetail = useSelector(state => state.loyality.loyalityDetail)
  const loyaltyCornerDets = useSelector(state => state.loyality.loyaltyCornerDets)
  const accesstokenscan = useSelector(state => state.auth.accessScanToken)

  const [isVisible, setVisible] = useState(false)
  const [userContacts, setContacts] = useState([])
  const [selectedContact, setSelectedContact] = useState("")
  const [amount, setAmount] = useState("")
  const [selectedVoucher, setSelctedVoucher] = useState(null)


  useEffect(() => {
    setTimeout(() => {
      dispatch(loyaltyCorner())

      dispatch(getHomeScreenData())

      const userData = getUserData("userDetail")
      userData.then(data => {
        if (data) {
          dispatch(setUserData({ data }))
          dispatch(getHomeScreenData())
        }
      })
      
    }, 600);
  }, [loyalityDetail])

  useEffect(() => {
    dispatch(LoyalityDetail())
  }, [])

  const cameraStatus = () => {
    request(
      Platform.OS === "ios"
        ? PERMISSIONS.IOS.CAMERA || PERMISSIONS.IOS.MICROPHONE
        : PERMISSIONS.ANDROID.CAMERA,
    )
      .then(result => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            // console.log("This feature is not available (on this device / in this context)")
            break
          case RESULTS.DENIED:
            // console.log("The permission has not been requested / is denied but requestable")
            break
          case RESULTS.GRANTED:
            // console.log("contacts>>", contacts)
            // contacts returned

            break
          case RESULTS.BLOCKED:
            Alert.alert(
              "",
              "Camera and Microphone Permission is Blocked. You can enable Settings > Deek Duke Go > Permissions > Toggle Camera and Toggle Microphone",
              [
                { text: "Cancel", onPress: () => cameraStatus() },
                { text: "Open Settings", onPress: () => _settings() },
              ],
              { cancelable: false },
            )
            // console.log("The permission is denied and not requestable anymore")
            break
        }
      })
      .catch(error => {
        console.log("Error", error)
        // …
      })
  }

  return (
    <View style={styles.container}>
      {/* <Header
        // headerText={"Loyalty"} commented by shan
        margnLeft={100}
        showLogoImage={true}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={styles.header}
        margLeft={100}
        showMnuIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
        onMenuPress={() => {
          navigation.openDrawer()
        }}
      /> */}
      <Loading isLoadings={isLoadig} />
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.openDrawer()
          }}
          style={{ padding: spacing[4] }}
        >
          <Image style={{ width: 35, height: 25 }} source={getIcon("menu")} />
        </TouchableOpacity>
        <View style={styles.logoContaner}>
          <Image
            style={{ height: 100, width: 80 }}
            resizeMode={"contain"}
            source={getIcon("headerLogo")}
          />
        </View>
      </View>

      <KeyboardAwareScrollView style={{ flex: 1, bottom: 20 }}>
        <ImageBackground
          style={{
            marginTop: 10,
            width: "100%",
            // height: 220,
            paddingTop: 70,
            paddingBottom: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
          source={getIcon("meal")}
        >
          <View>
            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate("Menu")}>
              <Text style={styles.gotToMenu}>{`Go to Menu`}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate("MyOrders")}>
              <Text style={styles.reOrder}>{`Re-order pervious meal`}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("SpinWheel")}>
              <Image
                style={{
                  width: 90,
                  height: 70,
                  alignSelf: "center",
                }}
                source={getIcon("spinWheel")}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
        

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate("Loyality", { loyalityDetail })}
        >
          <Text
            style={[
              {
                textAlign: "center",
                textAlignVertical: "center",
                fontSize: 35,
                fontFamily: "BrushUp",
                color: "#FBA928",
                alignSelf: "center",
                marginVertical: 30,
              },
            ]}
        >{`Loyalty Corner`}</Text>

        </TouchableOpacity>

        <View style={styles.seprator} />
        <LoyaltyCornTxtSect
          topTxt={`STATUS`}
          midTxt={loyaltyCornerDets?.LevelName}
          bottomTxt={`Check Status`}
          bottomClick={() => navigation.navigate("LoyalityCorner", { loyalityDetail })}
        />
        <View style={styles.seprator} />
        <LoyaltyCornTxtSect
          topTxt={`TOTAL STARS`}
          midTxt={loyaltyCornerDets?.TotalPoints ? `${loyaltyCornerDets?.TotalPoints} STARS` : '0 Stars'}
          bottomTxt={`Earn More`}
          bottomClick={() => navigation.navigate("BoostStar")}
        />
        <View style={styles.seprator} />
        <LoyaltyCornTxtSect
          topTxt={`REDEEMABLE AMOUNT`}
          midTxt={loyaltyCornerDets?.TotalAmounts ? `${formatMoney(loyaltyCornerDets?.TotalAmounts)} LBP` : '0 LBP'}
          bottomTxt={`My orders`}
          bottomClick={() => navigation.navigate("MyOrders")}
        />
        <View style={styles.seprator} />
        <Text style={[styles.gotToMenu, { width: 300 }]}>{`DON'T FORGET TO`}</Text>
        <TouchableOpacity>
          <Text
            style={[
              styles.gotToMenu,
              { backgroundColor: "#FFF", color: "#000", width: 150, fontSize: 22 },
            ]}
            onPress={() => {
              navigation.navigate("ScanBill"), cameraStatus()
            }}
          >{`SCAN YOUR BILL`}</Text>
        </TouchableOpacity>
        <Text style={[styles.gotToMenu, { width: 300, fontSize: 20 }]}>{`(DINE-IN ONLY)`}</Text>
      </KeyboardAwareScrollView>
    </View>
  )
}

export default LoyalityDetailScreen
