import React, { useState, useEffect, useMemo } from "react"
import {
  View,
  ViewStyle,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Wallpaper } from "../../components"
import { color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import OTPInputView from "@twotalltotems/react-native-otp-input"
import BottomButton from "../../components/button/BottomButton"
import CountryModal from "../../components/modals/CountryModal"
import { useSelector, useDispatch } from "react-redux"
import {
  setPhoneNumberCountryCode,
  signupConfirmation,
  resendSms,
  getNotifications,
  getFcm,
  getUserDetails,
  getCustomerDetail,
  loadOrders,
  deleveryScreenDataSteps,
  otpStatus,
} from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import CountryPicker from "./CountryPicker"
import { ValidateEmail } from "../../utils"

export interface PhoneVerificationProps extends NavigationInjectedProps<{}> { }

var inter

const PhoneVerification: React.FunctionComponent<PhoneVerificationProps> = props => {
  const entireState = useSelector(state => state)
  const auth = useSelector(state => state.auth)
  const requestId = useSelector(state => state.requestId)
  const dispatch = useDispatch()

  const [countryPicker, setCountryPicker] = useState(false)
  const [hasError, setHasError] = useState({})
  const [countryModalVisiable, setCountryModalVisiable] = useState(false)
  const [otpRequested, setOtpRequested] = useState(false)
  const [country, setCountry] = useState<string>("+961")
  const [phoneNumber, setPhoneNumber] = useState<string>("")
  const [otp, setOtp] = useState<string>(null)
  const [timer, settimer] = useState("0:30")
  const [erroMessage, setErroMessage] = useState("Resend Message in 0:30")
  // const [pinError, setPinError] = useState<string>()
  const [loading, setLoadingg] = useState(false)
  const [isPhoneNo, setisPhoneNo] = useState(true)
  const [isEmail, setisEmail] = useState(true)
  const [reqID, setreqID] = useState()
  const [clearOtp, setClearOtp] = useState(false)
  const [resendCode, setresendCode] = useState(false)
  const [otpToClear, setOtpToClear] = useState("")

  const [email, setEmail] = useState<string>()

  function startTimer(duration) {
    var timer = duration,
      minutes,
      seconds

    inter = setInterval(function () {
      //@ts-ignore
      minutes = parseInt(timer / 60, 10)
      //@ts-ignore
      seconds = parseInt(timer % 60, 10)
      minutes = minutes < 10 ? +minutes : minutes
      seconds = seconds < 10 ? "0" + seconds : seconds

      settimer(minutes + ":" + seconds)
      setErroMessage(`Resend Message in ${minutes} : ${seconds}`)

      if (--timer < 0) {
        setresendCode(true)
        clearInterval(inter)
        setOtpRequested(false)
        setErroMessage(`Resend Message now`)
      }
    }, 1000)
  }

  const inputRef = React.useRef(null)

  useEffect(() => {
    var responseType = entireState.auth.signupData.type
    console.log("responseType", responseType)

    if (responseType === "register") {
      setLoadingg(false)
      setOtpRequested(false)
      AlertHelper.show("success", "Success", "OTP verified")

      {
        /*onLogin*/

        dispatch(getNotifications())
        dispatch(getUserDetails())
        dispatch(getCustomerDetail())
        dispatch(loadOrders())
        dispatch(deleveryScreenDataSteps())
        // dispatch(getFcm())
      }
      props.navigation.navigate("PersonalInformation")
    }
  }, [entireState.auth.signupData.type])

  const validateEmail = email => {
    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return re.test(email)
  }
  const verify = () => {
    let error: any = {}
    if (!country) {
      error = {
        key: "country",
      }
    } else if (!phoneNumber) {
      AlertHelper.show("error", "Error", "Please enter phone number first")
      error = {
        key: "phoneNumber",
      }
      return
    } else if (!email) {
      AlertHelper.show("error", "Error", "Please enter email first")
      return
    } else if (!validateEmail(email)) {
      AlertHelper.show("error", "Error", "Please enter valid email")
      return
    } else proceed()
  }
  const resend = () => {
    setErroMessage(`Resend Message in  0:30`)
    setOtpRequested(true)
    dispatch(otpStatus(false))
    startTimer(60 * 0.5)
    dispatch(
      resendSms({
        phoneNumber,
        country,
        reqID,
      }),
    )
  }
  const proceed = () => {
    if (!otp) {
      setErroMessage(`Resend Message in  0:30`)
      setOtpRequested(true)
      startTimer(60 * 0.5)

      dispatch(
        setPhoneNumberCountryCode({
          phoneNumber: phoneNumber.replace(/^0+/, ""),
          country,
          otp,
          email,
        }),
      )
      // setTimeout(() => {
      inputRef.current.focusField(0)
      // }, 1000)
    } else if (email && phoneNumber && otp) {
      dispatch(
        signupConfirmation({
          phoneNumber,
          country,
          otp,
          reqID,
        }),
      )
    }
  }

  useMemo(() => {
    const { error, auth } = entireState

    setreqID(requestId.requestId)

    if (Object.keys(error.hasError).length > 0) {
      setOtp(null)
      setLoadingg(false)
      setClearOtp(false)
      if (!clearOtp) {
        setOtpToClear("")
      }
    }
  }, [entireState.error, entireState.auth, requestId])

  useMemo(() => {
    if (entireState.auth.isLoggedIn) {
      setOtpRequested(false)
      AlertHelper.show("success", "Success", "Login Successful")
      props.navigation.navigate("Home")
    }
  }, [entireState.auth.isLoggedIn])

  const signUp = () => {
    if (!email) {
      AlertHelper.show("error", "ERROR", "Please enter email first")
      return
    }
    setLoadingg(true)
    dispatch(otpStatus(false))
    dispatch(
      signupConfirmation({
        phoneNumber,
        country,
        otp,
        reqID,
      }),
    )
  }

  useEffect(() => {
    console.log("AUTH === ==== ====", auth)
    if (Object.keys(auth.otpError).length) {
      if (
        auth.otpError.message === "Mobile number and request ID do not match!" ||
        auth.otpError.message === "Mobile and Email does not match"
      ) {
        clearInterval(inter)
        setOtpRequested(false)
        setPhoneNumber("")
        setEmail("")
        setisPhoneNo(true)
        setresendCode(false)
        setClearOtp(false)
        setOtp(null)
      }
    }
  }, [entireState])

  return (
    <View style={FULL}>
      <Wallpaper />
      <View style={CONTAINER}>
        <View style={style.headerContainer}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.goBack()
            }}
            hitSlop={{ top: 20, bottom: 20, left: 50, right: 50 }}
            style={{
              justifyContent: "center",
              alignItems: "center",
              height: 15,
              width: 15,
            }}
          >
            <Image
              style={{ height: "100%", width: "100%" }}
              resizeMode={"contain"}
              source={getIcon("close")}
            ></Image>
          </TouchableOpacity>
          <View style={style.logoContaner}>
            <Image
              style={{ height: 100, width: 80 }}
              resizeMode={"contain"}
              source={getIcon("headerLogo")}
            />
          </View>
        </View>
        <ScrollView style={{ width: "99%" }}>
          <Text style={style.labelTop}>Enter your phone number</Text>
          <View style={style.inputContainer}>
            <TouchableOpacity
              onPress={() => {
                Platform.OS === "ios" ? setCountryModalVisiable(true) : setCountryPicker(true) // setshowCountry(true)
              }}
              style={[
                textFiledStyle,
                {
                  width: "20%",
                  marginRight: 15,
                  paddingTop: 18,
                  borderBottomColor: hasError && hasError.key === "country" ? "red" : color.gray,
                },
              ]}
            >
              <Text>{country}</Text>
            </TouchableOpacity>

            <TextInput
              maxLength={15}
              value={phoneNumber}
              onChangeText={(chnage: string) => {
                if (chnage.length > 6) {
                  setisPhoneNo(false)
                } else setisPhoneNo(true)

                setPhoneNumber(Number(chnage).toString())
              }}
              autoFocus={!requestId.otpStatus}
              keyboardType={"number-pad"}
              style={[
                textFiledStyle,
                {
                  width: "80%",
                  color: color.white,
                  borderBottomColor:
                    hasError && hasError.key === "phoneNumber"
                      ? "red"
                      : requestId.otpStatus
                        ? color.white
                        : color.gray,
                },
              ]}
            />
          </View>
          <Text style={style.enterConfirmationLabel}>
            Enter your area code and phone number. We will send you a code via SMS. Enter your code
            to login
          </Text>

          <View
            style={[
              {
                backgroundColor: "rgba(0,0,0,1)",
                width: "100%",
                paddingTop: 15,
                paddingBottom: 10,
              },
            ]}
          >
            <Text style={style.labelTop}>Enter your email address</Text>
            <TextInput
              value={email}
              autoCapitalize='none'
              onChangeText={(chnage: string) => {
                if (ValidateEmail(chnage)) {
                  setisEmail(false)
                } else {
                  setisEmail(true)
                }
                setEmail(chnage)
              }}
              keyboardType={"email-address"}
              style={[
                textFiledStyle,
                {
                  width: "100%",
                  alignItems: "center",
                  color: color.white,
                  borderBottomColor: color.gray,
                },
              ]}
            />
          </View>

          <Text
            style={[
              style.enterConfirmationLabel,
              requestId.otpStatus ? { color: color.primaryColor } : {},
            ]}
          >
            Enter confirmation code
          </Text>
          <OTPInputView
            editable={requestId.otpStatus ? true : false}
            ref={inputRef}
            autoFocusOnLoad={true}
            keyboardType='number-pad'
            style={
              requestId.otpStatus
                ? { width: "100%", height: 30, borderColor: color.primaryColor }
                : style.otpViewer
            }
            pinCount={6}
            clearInputs={clearOtp}
            code={otpToClear}
            codeInputFieldStyle={[
              underlineStyleBase,
              {
                borderBottomColor:
                  hasError && hasError.key === "otp"
                    ? "red"
                    : requestId.otpStatus
                      ? color.white
                      : color.gray,
              },
            ]}
            onCodeChanged={code => {
              setOtpToClear(code)
              if (code.length < 6) {
                setOtp(null)
              } else {
                signUp()
              }
            }}
            codeInputHighlightStyle={underlineStyleHighLighted}
            onCodeFilled={code => {
              setOtp(code)
            }}
          />

          <View
            style={{
              zIndex: 1,
              marginTop: 30,
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: Platform.OS === "ios" ? 0 : -10,
            }}
          >
            {otpRequested ? (
              <Text style={{ color: "red", fontSize: 14 }}> {erroMessage}</Text>
            ) : (
                <View />
              )}
            <Text
              onPress={() => {
                if (timer == "0:00" && email && phoneNumber) {
                  resend()
                }
              }}
              style={{
                color: timer == "0:00" && email && phoneNumber ? color.white : color.gray,
                fontSize: 14,
              }}
            >
              Resend code
            </Text>
          </View>

          <BottomButton
            disabled={isPhoneNo || isEmail || otpRequested}
            onPress={verify}
            label={"VERIFY"}
            btnStyle={style.verify}
          />
        </ScrollView>
      </View>

      <CountryPicker
        isVisible={countryPicker}
        getSelectedValue={selectedvalue => {
          setCountry(selectedvalue)
          setCountryPicker(false)
        }}
        onBackButtonPress={() => setCountryPicker(false)}
      />
      <CountryModal
        getSelectedValue={selectedvalue => {
          setCountry(selectedvalue)
          setCountryModalVisiable(false)
        }}
        isVisible={countryModalVisiable}
      />

      <Loading isLoadings={loading} />
    </View>
  )
}

export default PhoneVerification

const FULL: ViewStyle = {
  flex: 1,
}
const CONTAINER: ViewStyle = {
  backgroundColor: color.black50,
  padding: 10,
  alignItems: "flex-start",
  flex: 1,
}
const textFiledStyle: any = {
  padding: 10,
  height: 50,
  borderBottomColor: color.gray,
  borderBottomWidth: 1,
}
const underlineStyleBase: any = {
  width: 55,
  height: 45,
  borderWidth: 0,
  borderBottomWidth: 0.5,
}

const underlineStyleHighLighted: any = {
  borderColor: color.primaryColorHalf,
}
const style = StyleSheet.create({
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  logo: {
    height: 100,
    width: 80,
  },
  labelTop: {
    color: color.primaryColor,
  },
  inputContainer: {
    width: "100%",
    flexDirection: "row",
  },
  otpViewer: {
    width: "100%",
    height: 30,
    borderColor: color.primaryColorHalf,
  },
  enterConfirmationLabel: {
    color: color.primaryColorHalf,
    paddingTop: 15,
    fontFamily: "Helvetica",
  },
  detailsLabelMessage: {
    color: color.white,
    paddingTop: 15,
    fontFamily: "Helvetica",
  },
  verifyButton: {
    backgroundColor: color.primaryColor,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  verify: {
    marginTop: Platform.OS == "ios" ? 70 : 70,
    position: "relative",
  },
  logoContaner: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  verifyText: {
    color: color.black,
    fontFamily: "Helvetica",
    fontWeight: "bold",
  },
})
