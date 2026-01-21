import React, { useEffect, useState, useRef } from "react"
import { View, Vibration, Animated, Dimensions, Alert, Platform } from "react-native"
import { Header } from "../../components"
import styles from "./styles"

import { RNCamera } from "react-native-camera"
import QRCodeScanner from 'react-native-qrcode-scanner';

import { useDispatch, useSelector } from "react-redux"
import { deleveryScreenDataSteps, scanBillQR } from "../../redux/actions"
import Loading from "../../components/loading/Loading"

import SuccessModal from "../../components/successModal/SuccessModal.js"
import { closeSuccesModal } from "../../redux/actions"

// import { check, PERMISSIONS, RESULTS, request, openSettings } from 'react-native-permissions';
// const _settings = () => {
//   openSettings().catch(() => console.warn('cannot open settings'));
// }
const { height, width } = Dimensions.get("window")
const ScanBill = ({ navigation }) => {
  const dispatch = useDispatch()
  const isLoading = useSelector(state => state.loyality.isScanLoading)
  const moveY = useRef(new Animated.Value( - height * 0.20)).current
  const cameraRef = useRef(RNCamera.Constants.CameraStatus)
  const [isBarcodeRead, setIsBarcodeRead] = useState(false)
  const opnScanFaildMdl = useSelector(state => state.loyality.opnScanFaildMdl)
  const scanData = useSelector(state => state.loyality.scanData)

  const [showModal, setShowModal] = useState(true)

  /**
   * Reactivating Scan when come back to scan page.
   */
  useEffect(() => {
    const listenNavigation = navigation.addListener(
      'focus',
      () => {
        setIsBarcodeRead(false)
      }
    );

    return () => listenNavigation();
  }, [navigation])

  useEffect(() => {
    // cameraStatus()
    moving()
    dispatch(deleveryScreenDataSteps())

  }, [])

  const moving = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(moveY, {
          toValue: height * 0.20,
          duration: 5000,
        }),
        Animated.timing(moveY, {
          toValue: - height * 0.20,
          duration: 5000,
        }),
      ]),
    ).start(() => moving())
  }

  const onBarCodeRead = event => {
    if (!isBarcodeRead) {
      setIsBarcodeRead(true)
      Vibration.vibrate()
      dispatch(scanBillQR({ code: event.data }))
    }
  }
  // const cameraStatus = () => {
  //   request(Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA || PERMISSIONS.IOS.MICROPHONE : PERMISSIONS.ANDROID.CAMERA)
  //     .then(result => {
  //       switch (result) {
  //         case RESULTS.UNAVAILABLE:
  //           // console.log("This feature is not available (on this device / in this context)")
  //           break
  //         case RESULTS.DENIED:
  //           // console.log("The permission has not been requested / is denied but requestable")
  //           break
  //         case RESULTS.GRANTED:
  //           // console.log("contacts>>", contacts)
  //           onBarCodeRead()
  //           if (err) {
  //             throw err
  //           }
  //           // contacts returned

  //           break
  //         case RESULTS.BLOCKED:
  //           Alert.alert(
  //             "",
  //             "Camera and Microphone Permission is Blocked. You can enable Settings > Deek Duke Go > Permissions > Toggle Camera and Toggle Microphone",
  //             [
  //               { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
  //               { text: 'Open Settings', onPress: () => _settings() },
  //             ],
  //             { cancelable: false }
  //           )
  //           // console.log("The permission is denied and not requestable anymore")
  //           break
  //       }
  //     })
  //     .catch(error => {
  //       console.log("Error", error)
  //       // …
  //     })
  // }
  console.log("STATUS", cameraRef.current.state)
  // console.log("cameraRef", cameraRef)

  return (
    <View style={styles.container}>
      <Header
        onLeftPress={() => {
          navigation.goBack()
        }}
        headerText={"Scan Bill"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={styles.header}
        showBackIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />

      {opnScanFaildMdl && (
        <SuccessModal
          onClose={() => {
            setShowModal(false)
            dispatch(closeSuccesModal())
            navigation.goBack()
          }}
          // scanAgain={() => {
          //   setIsBarcodeRead(false)
          //   setShowModal(false)
          //   dispatch(closeSuccesModal())
          // }}
          // onCancel={() => {
          //   dispatch(closeSuccesModal())
          //   setShowModal(false)
          //   navigation.goBack()
          // }}
          isVisible={showModal}
          statusMessage={`UH-HO`}
          message={scanData?.message}
        />
      )}

      <View style={styles.innerContainer}>
        {/* <RNCamera
          ref={cameraRef}
          style={styles.cameraContainer}
          ratio={"3:3"}
          onBarCodeRead={onBarCodeRead}
        >
          <Animated.View
            style={{
              height: 2,
              width: "100%",
              backgroundColor: "red",
              transform: [{ translateY: moveY }],
            }}
          />
        </RNCamera> */}
        <QRCodeScanner
          reactivate={true}
          vibrate={false}
          showMarker={true}
          customMarker={
            <Animated.View
              style={{
                height: 2,
                width: "100%",
                backgroundColor: "red",
                transform: [{ translateY: moveY }],
              }}
            />
          }
          cameraProps={{ 
            ratio:'3:3',
          }}
          onRead={onBarCodeRead}
          cameraStyle={{ height: 200, width: width - 40, alignSelf: 'center', justifyContent: 'center' }}
        />
      </View>

      <Loading isLoadings={isLoading} />
    </View>
  )
}

export default ScanBill

