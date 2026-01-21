import { call, put, takeLatest } from "redux-saga/effects"
import axios from "axios"
import {
  LOAD_CATEGORIES,
  SET_PHONE_NUMBER_COUNTRY_CODE,
  SIGNUP_CONFIRMATION,
  RESEND_SMS,
  REGISTER_USER,
  GET_USER_DETAILS,
  EDIT_CUSTOMER_DETAIL,
  SET_PHONE_NUMBER_COUNTRY_ERROR,
  SETUP_PUSH_REQUEST,
  SETUP_PUSH_SUCCESS,
  SETUP_PUSH_ERROR,
  TOKEN_SCAN,
  GET_LOYALITY_DETAILS_REQUEST,
  TOKEN_SUCCESS,
} from "../actionTypes"
import { APIS, ORGANIZATION_ID, VOC_KEY, CHANNEL_ID, LOYALTY_ID, TOKEN } from "../../api/ApiList"
import { dataAppender } from "../../api/RequestMaker"
import {
  setUserDetail,
  getToken,
  getLoyaltyId,
  getFirebaseToken,
} from "../../components/utils/CartSetter"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import get from "lodash.get"
import DeviceInfo from "react-native-device-info"
import { Platform, Alert } from "react-native"
import VersionInfo from "react-native-version-info"
import store from "../store"
import { setPushNotification, tokenScan } from "../actions"
import { analyticEvents } from "../../utils"
import AsyncStorage from "@react-native-community/async-storage"
//1 worker saga
export function* fetchToken() {
  try {
    const responce = yield call(
      axios.get,
      `${APIS.GET_TOKEN}?organization_id=${ORGANIZATION_ID}&voc_key=${VOC_KEY}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}`,
    )
    console.log(" responce TOKEN >> ", responce)

    yield put({
      type: TOKEN_SUCCESS,
      payload: responce.data.token,
    })
    return responce
  } catch (error) { }
}
//2 watcher saga
export function* genrateTokeWatcher() {
  yield takeLatest(GET_LOYALITY_DETAILS_REQUEST, fetchToken)
}

export function* fetchTokenForScan() {
  console.log("FETCHTOKENSCAN === ===== ======")
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    var formdata = new FormData()
    formdata.append("OrgId", ORGANIZATION_ID)
    formdata.append("ChannelId", CHANNEL_ID)
    formdata.append(
      "LoyaltyId",
      typeof userDetails !== "undefined" && typeof userDetails.details !== "undefined"
        ? userDetails.details.LoyaltyId
        : "",
    )
    formdata.append("VKey", "C7lMNjn4")

    console.log("requestOptions for PROMO", formdata)

    const responce = yield call(() => {
      return fetch(APIS.GENERATE_TOKEN_SCAN, {
        method: "POST",
        body: formdata,
      })
        .then(
          response => response.json(),

          // console.log("REQUEST OPTION", requestOptions, responce)
        )
        .catch(error => {
          console.log("in catch error..", error)
        })
    })
    yield put({
      type: TOKEN_SCAN,
      payload: responce.token,
    })
    AsyncStorage.setItem("scanToken", responce.token)
    return console.log("response for PROMO>>>>>><><><><><><><>.", responce.token)
  } catch (error) {
    console.log("errrrr", error, error.response)
  }
}
//2 watcher saga
export function* fetchTokenForScanWatcher() {
  yield takeLatest(GET_LOYALITY_DETAILS_REQUEST, fetchTokenForScan)
}

export function* getOtpWorker(action) {
  try {
    const { phoneNumber, country, email } = action.payload
    let countryPhone = `${country.replace(/[^\w\s]/gi, "")}${phoneNumber}`
    const token = yield call(getToken)
    console.log("requestOptions>>>>>>>", token)

    const requestOptions = yield dataAppender([
      { MobileNumber: countryPhone },
      { CountryCode: country },
      { token: token },
      // { token: TOKEN },
      { Email: email },
      // { LoyaltyId: LOYALTY_ID },
    ])
    console.log("requestOptions>>>>>>>", requestOptions)

    const requestOptions1 = new FormData()
    requestOptions1.append("token", token)
    requestOptions1.append("organization_id", ORGANIZATION_ID)
    requestOptions1.append("channel_id", CHANNEL_ID)
    requestOptions1.append("MobileNumber", countryPhone)
    requestOptions1.append("Email", email)
    requestOptions1.append("CountryCode", country)

    /* work pending to get the otp message here*/
    const responce = yield call(
      async () => {
        return fetch(APIS.SIGNUP_POST, {
          method: "POST",
          body: requestOptions1,
        })
          .then(response => response.json())
          .catch(err => console.log(err))
      } /*axios.post, APIS.SIGNUP_POST, requestOptions*/,
    )
    // console.log("RESPONSE === ==== ===",responce)
    /*set respunce to store*/
    if (responce.status === "error") {
      /* dispatch action to aware the store*/
      AlertHelper.show("error", "Error", responce.message)
      yield put({ type: SET_PHONE_NUMBER_COUNTRY_ERROR, payload: responce })
      yield put({ type: "API_ERROR", payload: responce })
    }
    if (responce.status === "success") {
      yield put({ type: "REQUEST_ID", payload: responce.data.RequestId })
      yield put({ type: "OTP_SUCCESS", payload: true })
      /* dispatch action to aware the store*/
    }
    console.log("responce from OTP ==>", responce)
  } catch (error) {
    console.log("Error while fetching OTP", error)
  }
}
//2 watcher saga
export function* getOtpWatcher() {
  yield takeLatest(SET_PHONE_NUMBER_COUNTRY_CODE, getOtpWorker)
}

export function* signUpConfirmationWorker(action) {
  const { phoneNumber, country, otp, reqID } = action.payload
  let countryPhone = `${country.replace(/[^\w\s]/gi, "")}${phoneNumber}`
  const requestOptions = dataAppender([
    { MobileNumber: countryPhone },
    { PinCode: otp },
    { CountryCode: country },
    { RequestId: reqID },
    { token: TOKEN },
    { LoyaltyId: LOYALTY_ID },
  ])

  const token = yield call(getToken)

  const requestOptions1 = new FormData()
  requestOptions1.append("token", token)
  requestOptions1.append("organization_id", ORGANIZATION_ID)
  requestOptions1.append("channel_id", CHANNEL_ID)
  requestOptions1.append("MobileNumber", countryPhone)
  requestOptions1.append("CountryCode", country)
  requestOptions1.append("PinCode", otp)
  requestOptions1.append("RequestId", reqID)

  console.log("RESPONSE SIGNUP CONFIRMATION ==== ==== ====", requestOptions)
  const responce = yield call(async () => {
    return fetch(APIS.SIGNUP_CONFIRMATION, {
      method: "POST",
      body: requestOptions1,
    }).then(response => response.json())
  })
  console.log("responc login=>", responce)
  yield put({ type: "SIGNUP_CONFIRMATION_SUCCESS", payload: responce })
  if (responce.type === "login") {
    yield put({
      type: "GET_USER_DETAILS_SUCESS",
      payload: { details: responce.data.customer.details, token: responce.data.token },
    })
    yield put({ type: "LOGIN", payload: true })
    setUserDetail("userDetail", {
      details: responce.data.customer.details,
      token: responce.data.token,
    })
    setTimeout(() => {
      store.dispatch(setPushNotification())
    }, 5000)
  }

  /*set respunce to store*/
  if (responce.status === "no" || responce.status == false) {
    AlertHelper.show("error", "Error", responce.message)
    /* dispatch action to aware the store*/
    yield put({ type: SET_PHONE_NUMBER_COUNTRY_ERROR, payload: responce })
    yield put({ type: "API_ERROR", payload: responce })
  } else if (responce.message === "success") {
    yield put({ type: "REQUEST_ID", payload: responce.data.RequestId })
    /* dispatch action to aware the store*/
  }
}

//2 watcher saga
export function* signUpConfirmationWatcher() {
  yield takeLatest(SIGNUP_CONFIRMATION, signUpConfirmationWorker)
}
export function* ResendSmsWorker(action) {
  const { phoneNumber, country, reqID } = action.payload
  let countryPhone = `${country.replace(/[^\w\s]/gi, "")}${phoneNumber}`
  const requestOptions = dataAppender([{ MobileNumber: countryPhone }, { RequestId: reqID }])
  const responce = yield call(async () => {
    console.log("request", await requestOptions)

    return fetch(APIS.RESENDCODE_POST, await requestOptions).then(response => response.json())
  })

  yield put({ type: "RESEND_SMS_SUCCESS", payload: responce.data })

  /*set respunce to store*/
  if (responce.status === "no") {
    /* dispatch action to aware the store*/
    yield put({ type: SET_PHONE_NUMBER_COUNTRY_ERROR, payload: responce })

    yield put({ type: "API_ERROR", payload: responce })
  } else {
    /* dispatch action to aware the store*/
  }
}
export function* ResendSmsWatcher() {
  yield takeLatest(RESEND_SMS, ResendSmsWorker)
}

export function* RegisterUserWorker(action) {
  let {
    firstName,
    lastName,
    email,
    gender,
    dob,
    isEnabledPush,
    isEnabledBeacon,
    reqID,
    phoneNumber,
    country,
    photo,
  } = action.payload

  let requestId = parseInt(reqID, 10)
  const requestOptions = dataAppender([
    { MobileNumber: phoneNumber },
    { RequestId: requestId },
    { Email: email },
    { CountryCode: country.replace(/[^\w\s]/gi, "") },
    { FirstName: firstName },
    { LastName: lastName },
    { Gender: gender ? 2 : 1 },
    { Birthday: dob },
    {
      Photo: get(photo, "uri")
        ? {
          uri: photo.uri,
          name: photo.fileName ? photo.fileName : imageName(photo),
          type: photo.type,
        }
        : "",
    },
    { photo: photo ? photo.uri : "" },
    { PushNotification: isEnabledPush ? 1 : 0 },
    { BeaconNotification: isEnabledBeacon ? 1 : 0 },
  ])

  console.log("requestId type is " + typeof requestId)
  console.log("reqID type is " + typeof reqID)
  // Alert.alert(reqID + requestId)

  const token = yield call(getToken)

  const requestOptions1 = new FormData()
  requestOptions1.append("token", token)
  requestOptions1.append("organization_id", ORGANIZATION_ID)
  requestOptions1.append("channel_id", CHANNEL_ID)
  requestOptions1.append("MobileNumber", parseInt(phoneNumber))
  requestOptions1.append("Email", email)
  requestOptions1.append("CountryCode", parseInt(country))
  requestOptions1.append("RequestId", requestId)
  requestOptions1.append("AppVersion", 1.0)
  requestOptions1.append("Photo", photo ? photo.uri : "")
  requestOptions1.append("FirstName", firstName)
  requestOptions1.append("LastName", lastName)
  requestOptions1.append("Gender", "male")
  requestOptions1.append("Birthday", dob)
  requestOptions1.append("PushNotification", 0)
  requestOptions1.append("BeaconNotification", 0)
  console.log("reqID " + reqID + " Int reqID " + parseInt(reqID, 10))

  // const res = yield call(() =>
  //   axios.post(
  //     APIS.REGISTER_USER,
  //     {
  //       token: token,
  //       organization_id: ORGANIZATION_ID,
  //       channel_id: CHANNEL_ID,
  //       MobileNumber: parseInt(phoneNumber.trim(), 10),
  //       Email: email,
  //       CountryCode: parseInt(country.trim(), 10),
  //       RequestId: parseInt(reqID.trim(), 10),
  //       AppVersion: 1.0,
  //       Photo: "",
  //       FirstName: firstName,
  //       LastName: lastName,
  //       Gender: "male",
  //       Birthday: dob,
  //       PushNotification: 1,
  //       BeaconNotification: 1,
  //     },
  //     {
  //       headers: {
  //         authorization: `${token}`,
  //       },
  //     },
  //   ),
  // )

  const responce = yield call(async () => {
    return fetch(APIS.REGISTER_USER, {
      method: "POST",
      body: requestOptions1,
      // body: {
      //   token: token,
      //   organization_id: ORGANIZATION_ID,
      //   channel_id: CHANNEL_ID,
      //   MobileNumber: phoneNumber,
      //   Email: email,
      //   CountryCode: country,
      //   RequestId: requestId,
      //   AppVersion: 1.0,
      //   Photo: "",
      //   FirstName: firstName,
      //   LastName: lastName,
      //   Gender: gender,
      //   Birthday: dob,
      //   PushNotification: 0,
      //   BeaconNotification: 0,
      // },
    }).then(response => response.json())
  })
  console.log("register=>0", responce)

  /*set respunce to store*/
  if (responce.status === "no") {
    /* dispatch action to aware the store*/
    yield put({ type: "API_ERROR", payload: responce })
  } else if (responce.message === "success") {
    yield put({
      type: "GET_USER_DETAILS_SUCESS",
      payload: { details: responce.data.details, token: responce.data.token },
    })
    yield put({ type: "REGISTER_SUCCESS", payload: true })
    AlertHelper.show("success", "Success", "user Register successfully")
    setUserDetail("userDetail", { details: responce.data.details, token: responce.data.token })
    setTimeout(() => {
      store.dispatch(setPushNotification())
    }, 5000)

    analyticEvents("fb_mobile_complete_registration")
    /* dispatch action to aware the store*/
  }
}
export function* RegisterUserWatcher() {
  yield takeLatest(REGISTER_USER, RegisterUserWorker)
}

export function* getUserDetailsWorker() {
  try {
    //console.log("worker >>>")
    const userDetails = JSON.parse(yield call(getLoyaltyId))
    const responce = yield call(
      axios.get,
      `${APIS.GET_CUSTOMER_DETAILS}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    //console.log("GET_USER_DETAILS_SUCESS >> ", responce)

    yield put({
      type: "GET_USER_DETAILS_SUCESS",
      payload: responce.data.data,
    })
  } catch (error) {
    yield put({
      type: "GET_USER_DETAILS_FAILED",
      payload: error,
    })
  }
}
export function* getUserDetailsWatcher() {
  yield takeLatest(GET_USER_DETAILS, getUserDetailsWorker)
}

function imageName(response) {
  let slash = response.uri.lastIndexOf("/")
  var result = response.uri.substring(slash + 1)
  return result.toString()
}

export function* EditUserWorker(action) {
  const {
    firstName,
    lastName,
    email,
    gender,
    dob,
    photo,
    PushNotification,
    BeaconNotification,
  } = action.payload
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  const requestOptions = yield dataAppender([
    { Email: email },
    { FirstName: firstName },
    { LastName: lastName },
    { Gender: gender ? 2 : 1 },
    { Birthday: dob },
    { LoyaltyId: userDetails.details.LoyaltyId },
    { token: userDetails.token },
    {
      Photo: get(photo, "uri")
        ? {
          uri: photo.uri,
          name: photo.fileName ? photo.fileName : imageName(photo),
          type: photo.type,
        }
        : "",
    },
    { PushNotification },
    { BeaconNotification },
  ])
  console.log("requestOptions", requestOptions)

  const responce = yield call(async () => {
    return fetch(APIS.EDIT_ACCOUNT, requestOptions).then(response => response.json())
  })
  console.log("redponc edit", responce)

  /*set respunce to store*/
  if (responce.status === "no") {
    /* dispatch action to aware the store*/
    yield put({ type: "API_ERROR", payload: responce })
  } else if (responce.message === "success") {
    yield put({ type: "GET_USER_DETAILS_SUCESS", payload: responce.data })
    setUserDetail("userDetail", { details: responce.data.details, token: userDetails.token })
    /* dispatch action to aware the store*/
  }
}
export function* EditUserWatcher() {
  yield takeLatest(EDIT_CUSTOMER_DETAIL, EditUserWorker)
}

// ------------ SET PUSH --------------------

export function* PushNotificationWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  let fbToken = JSON.parse(yield call(getFirebaseToken))

  console.log("fbToken", fbToken, userDetails)

  // const requestOptions = yield dataAppender([
  //   { token: userDetails.token },
  //   { LoyaltyId: parseInt(get(userDetails, "details.LoyaltyId", "")) },
  //   { DeviceId: DeviceInfo.getDeviceId() },
  //   { PushId: store.getState().auth.firebeaseToken },
  //   { AllowPush: "1" },
  //   { AppVersion: VersionInfo.appVersion },
  //   { OsVersion: DeviceInfo.getSystemVersion() },
  //   { OsPlatform: Platform.OS },
  //   {
  //     DeviceModel: DeviceInfo.getModel(),
  //   },
  // ])

  const requestOptions1 = new FormData()
  requestOptions1.append("token", userDetails.token)
  requestOptions1.append("organization_id", ORGANIZATION_ID)
  requestOptions1.append("channel_id", CHANNEL_ID)
  requestOptions1.append("LoyaltyId", parseInt(get(userDetails, "details.LoyaltyId", "")))
  requestOptions1.append("DeviceId", DeviceInfo.getDeviceId())
  requestOptions1.append("PushId", store.getState().auth.firebeaseToken)
  requestOptions1.append("AllowPush", "1")
  requestOptions1.append("AppVersion", VersionInfo.appVersion)
  requestOptions1.append("OsVersion", DeviceInfo.getSystemVersion())
  requestOptions1.append("OsPlatform", Platform.OS)
  requestOptions1.append("DeviceModel", DeviceInfo.getModel())

  console.log("fcm requestOptions", requestOptions1)
  try {
    const responce = yield call(async () => {
      return fetch(`${APIS.SEND_FIREBASE_TOKEN}`, {
        method: "POST",
        body: requestOptions1,
      }).then(response => {
        console.log("fb response", response)

        return response.json()
      })
    })
    console.log("SEND_FIREBASE_TOKEN ", responce)

    /*set respunce to store*/
    if (responce.status === "no") {
      yield put({ type: SETUP_PUSH_ERROR })
    } else if (responce.message === "success") {
      yield put({ type: SETUP_PUSH_SUCCESS })
    }
  } catch (error) {
    yield put({ type: SETUP_PUSH_ERROR })
  }
}

export function* PushNotificationWatcher() {
  yield takeLatest(SETUP_PUSH_REQUEST, PushNotificationWorker)
}
