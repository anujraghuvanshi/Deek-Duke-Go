import React, { useState, useEffect } from "react"
import { View, Image, TouchableOpacity, Platform, Alert, SafeAreaView } from "react-native"
import styles from "./styles"
import { Header, Wallpaper, Text } from "../../components"
import getIcon from "../../components/utils/getIcon"
import BottomButton from "../../components/button/BottomButton"
import { useDispatch, useSelector } from "react-redux"
import {
  deleveryScreenDataSteps,
  sendAmount,
  sendVoucher,
  loyaltyCorner,
  sendMoney,
  voucherList,
  shareVoucher,
} from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import ContactModal from "../../components/ContactModal"
import get from "lodash.get"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import VoucherCard from "../../components/VoucherCard"
import { getContacts } from "../../utils/index"
import formatMoney from "../../utils/moneyFormat"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import { check, PERMISSIONS, RESULTS, request, openSettings } from "react-native-permissions"
import SuccessModal from "../../components/successModal/SuccessModal.js"
// var getAppstoreAppMetadata = require("react-native-appstore-version-checker").getAppstoreAppMetadata
import VersionCheck from "react-native-version-check"
const RNVersionCheck = require("react-native").NativeModules.RNVersionCheck
import InAppUpdate from "./InAppUpdate"

import {  color } from "../../theme"

const _settings = () => {
  openSettings().catch(() => console.warn("cannot open settings"))
}
var arrayholder = []

const Loyality = ({ navigation, Id }) => {
  const dispatch = useDispatch()
  const isLoadig = useSelector(state => state.loyality.isLoading)
  const isVoucherLoading = useSelector(state => state.loyality.isVoucherLoading)
  const loyalityDetail = useSelector(state => state.loyality.loyalityDetail)
  const accesstokenscan = useSelector(state => state.auth.accessScanToken)
  const loyaltyCornerDets = useSelector(state => state.loyality.loyaltyCornerDets)
  const voucher_list = useSelector(state => state.loyality.voucherList)
  const opnSendMnyMdl = useSelector(state => state.loyality.opnSendMnyMdl)
  const opnShareMdl = useSelector(state => state.loyality.opnShareMdl)
  const moneyRecvData = useSelector(state => state.loyality.moneyRecvData)

  const sharedVoucherData = useSelector(state => state.loyality.sharedVoucherData)

  const [isVisible, setVisible] = useState(false)
  const [userContacts, setContacts] = useState([])
  const [selectedContact, setSelectedContact] = useState("")
  const [amount, setAmount] = useState("")
  const [selectedVoucher, setSelctedVoucher] = useState(null)
  // console.log("CONTACT +++++ ++++++ +++++", selectedContact.givenName)
  useEffect(() => {
    dispatch(loyaltyCorner())
    dispatch(voucherList())

    cameraStatus()
    getContacts().then(res => {
      setContacts(res)
      arrayholder = res
    })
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
  const handlePress = () => {
    if (selectedVoucher) {
      if (selectedContact) {
        if (Number(loyaltyCornerDets.TotalAmounts) > Number(selectedVoucher.value)) {
          // alert(JSON.stringify(selectedVoucher))
          dispatch(
            shareVoucher({
              SenderMobile: loyalityDetail.FullMobile,
              ReceiverMobile: get(selectedContact, "phoneNumbers[0].number", "")
                .replace(/[+.#-]/g, "")
                .split(" ")
                .join(""),
              ReceiverName: selectedContact.givenName,
              VoucherCode: selectedVoucher.voucherNo,
              VoucherValue: selectedVoucher.value,
            }),
          )
        } else {
          AlertHelper.show("error", "Error", "Amount is insufficient")
        }
      } else {
        AlertHelper.show("error", "Error", "Please select above fields")
      }
    } else {
      if (amount && selectedContact) {
        if (Number(loyaltyCornerDets.TotalAmounts) > Number(amount)) {
          dispatch(
            sendMoney({
              SenderMobile: loyalityDetail.FullMobile,
              ReceiverMobile: get(selectedContact, "phoneNumbers[0].number", "")
                .replace(/[+.#-]/g, "")
                .split(" ")
                .join(""),
              Amount: amount,
            }),
          )
        } else {
          AlertHelper.show("error", "Error", "Amount is insufficient" + amount)
        }
      } else {
        AlertHelper.show("error", "Error", "Please select above fields")
      }
    }
  }

  const onSearchContact = text => {
    const newData = arrayholder.filter(item => {
      const itemData = item.displayName ? `${item.displayName}` : `${item.givenName}`
      const textData = text?.toLowerCase()
      return itemData?.toLowerCase()?.includes(textData)
    })

    setContacts(newData)
  }

  console.log("loyalityDetail", loyalityDetail)

  let LevelName =
    typeof loyalityDetail !== "undefined" && typeof loyalityDetail?.Level !== "undefined"
      ? loyalityDetail?.Level?.LevelName
      : ""
  return (
    <SafeAreaView style={styles.container}>
      <Wallpaper />

      {opnSendMnyMdl && (
        <SuccessModal
          isVisible={opnSendMnyMdl}
          statusMessage={moneyRecvData?.message === "success" ? `Transferred` : `UH-OH`}
          message={moneyRecvData?.message === "success" ? `Transferred` : `Amount not transferred`}
        />
      )}

      {opnShareMdl && (
        <SuccessModal
          isVisible={opnShareMdl}
          statusMessage={sharedVoucherData?.message === "Transferred" ? `Success` : `UH-OH`}
          message={
            sharedVoucherData?.message === "Transferred" ? `Voucher Shared` : `Voucher not Shared`
          }
        />
      )}

      <Header
        rightText={'LOYALTY CORNER'}
        rightTextStyle={{ flex: 10}}
        onLeftPress={() => {
          navigation.goBack()
        }}
        showLogoImage={true}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={styles.header}
        showBackIcon={true}
        onMenuPress={() => {
          navigation.openDrawer()
        }}
      />

      <Loading isLoadings={isLoadig || isVoucherLoading} />

      <KeyboardAwareScrollView style={{ flex: 1, bottom: 20 }}>
        {/* UserInfo Container */}
        <View style={{paddingVertical: 10, paddingHorizontal: 20}}>
          <View style={styles.userContainer}>
            <View style={{flexDirection: 'column', flex: 1, alignItems: 'center'}}>
              <Image resizeMode="contain" style={styles.profileIcon} source={getIcon("profileMale")} />
            </View>
            <View style={styles.nameContainer}>
              <View style={{ alignItems: "center", justifyContent: 'center' }}>
                <TouchableOpacity
                  style={styles.heroContainer}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate("LoyalityCorner", { loyalityDetail })}
                >
                  {/* <Image resizeMode="contain" style={styles.rocketIcon} source={getIcon("rocket")} /> */}
                  <Text style={styles.heroText}>{loyaltyCornerDets?.LevelName}</Text>
                  
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.flexContainer]}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate("LoyalityCorner")}
                >
                  <Text style={styles.loyaltyText}>Loyalty Corner Details</Text>
                  <Image
                    tintColor="white"
                    resizeMode="contain"
                    style={[styles.rightIcon]}
                    source={getIcon("rightArrow")}
                  />
                </TouchableOpacity>
                
              </View>
            </View>
          </View>
          <View style={styles.editProfile}>
            <Text style={styles.userName}>
              {get(loyalityDetail, "FirstName")} {get(loyalityDetail, "LastName")}
            </Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate("Edit")}>
              <Text style={{color: color.white, textDecorationLine: 'underline', color: color.primaryColor}}> Edit Profile </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Starts */}

        <View style={styles.starsSection}>
          <View style={[styles.flexContainer, styles.starsContainer]}>
            <Text style={[styles.starText, {color: color.black}]}>TOTAL STARS</Text>
            {loyaltyCornerDets && <View style={{flexDirection: 'row', alignSelf:'center', flexBasis: '30%'}}>
              <Text style={[styles.starText]}>
                {get(loyaltyCornerDets, "TotalPoints")}
              </Text>
              <Image
                style={{ width: 20, height: 30, resizeMode: "contain", tintColor: "#fff", marginLeft: 5 }}
                source={require("../../components/staticImages/star.png")}
              />
            </View>}
          </View>

          <View style={[styles.flexContainer, styles.starsContainer]}>
            <Text style={[styles.starText, { flexBasis: "48%", color: color.black }]}>DON'T FORGET TO</Text>
            <TouchableOpacity
              style={styles.boostContainer}
              onPress={() => {
                navigation.navigate("ScanBill"), cameraStatus()
              }}
            >
              <Text style={styles.scanBill}>Scan Your Bill</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.flexContainer, styles.starsContainer, { marginBottom: 20 }]}>
            <Text style={[styles.starText, {color: color.black}]}>GET STARS</Text>
            <TouchableOpacity
              style={styles.boostContainer}
              onPress={() => navigation.navigate("BoostStar")}
            >
              <Text style={styles.scanBill}>Boost</Text>
            </TouchableOpacity>
          </View>

        </View>
        
        <View style={[styles.flexContainer, styles.starsContainer, { marginBottom: 20 }]}>
          <Text style={[styles.starText, { flexBasis: "60%" }]}>REDEEMABLE AMOUNT</Text>
          <View style={{ alignItems: "center" }}>
            <Text style={styles.reedemAmount}>
              {formatMoney(get(loyaltyCornerDets, "TotalAmounts"))} LBP
            </Text>
            <View style={[styles.flexContainer, { alignSelf: "flex-end" }]}>
              <Text
                onPress={() => navigation.navigate("MyOrders", { Id: "10" })}
                style={styles.myOrder}
              >
                My Orders
              </Text>
              <Image
                resizeMode="contain"
                style={[styles.rightIcon, { marginTop: 4, marginLeft: 5 }]}
                source={getIcon("rightArrow")}
              />
            </View>
          </View>
        </View>
        <View style={[styles.seprator, {backgroundColor: color.white}]} />
        <Text style={styles.friend}>SEND TO A FRIEND</Text>
        <VoucherCard
          loyalityDetail={loyaltyCornerDets}
          voucherList={voucher_list}
          amount={amount}
          onChangeAmount={e => setAmount(e)}
          selectedContact={selectedContact}
          onContact={() => setVisible(true)}
          onVoucher={e => setSelctedVoucher(e)}
          selectedVoucher={selectedVoucher}
        />

        <TouchableOpacity style={styles.sendButton} onPress={handlePress} >
          <Text style={[styles.scanBill, {fontSize: 18}]}>SEND</Text>
        </TouchableOpacity>

      </KeyboardAwareScrollView>

      {isVisible && (
        <ContactModal
          isVisible={isVisible}
          data={userContacts}
          onClose={() => {
            setVisible(false)
            setContacts(arrayholder)
          }}
          onContact={e => setSelectedContact(e)}
          onChangeText={onSearchContact}
        />
      )}
    </SafeAreaView>
  )
}

export default Loyality
