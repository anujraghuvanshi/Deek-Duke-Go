import { call, put, takeLatest } from "redux-saga/effects"
import axios from "axios"
import {
  GET_HOME_SCREEN_DATA,
  GET_DELIVERY_DATA,
  GET_DELIVERY_DATA_STEPS,
  GET_DELIVERY_DATA_STEPS_ERROR,
  DELETE_CARD_REQUEST,
  DELETE_CARD_ERROR,
  DELETE_CARD_SUCCESS,
  GET_HOME_SCREEN_DATA_ERROR,
} from "../actionTypes"
import { APIS, ORGANIZATION_ID, CHANNEL_ID, LOYALTY_ID, TOKEN } from "../../api/ApiList"
import { getLoyaltyId, getInitialToken } from "../../components/utils/CartSetter"
import { dataAppender } from "../../api/RequestMaker"
import VersionInfo from "react-native-version-info"
import DeviceInfo from "react-native-device-info"
import { Platform } from "react-native"

// console.log("VersionInfo", VersionInfo)

export function* homeScreenDataWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    // const userDetails = JSON.parse(yield call(getLoyaltyId))
    // console.log("TOKEN", TOKEN, "LOYALTYID", userDetails.details.LoyaltyId, "STATIC LOYALTY ID", LOYALTY_ID)
    const token = yield call(getInitialToken)

    const responce = yield call(
      axios.get,
      `${
        APIS.GET_HOME_SCREEN_DATA
      }/?token=${token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}&DeviceId=${DeviceInfo.getDeviceId()}&OsPlatform=${
        Platform.OS
      }&AppVersion=${VersionInfo.appVersion}`,
    )
    console.log("homescreen", responce)

    yield put({ type: "GET_HOME_SCREEN_DATA_SUCCESS", payload: responce.data })
  } catch (error) {
    // console.log("TOKEN", userDetails.token, "STATIC LOYALTY ID", LOYALTY_ID)

    console.log("error", error)
    yield put({ type: GET_HOME_SCREEN_DATA_ERROR })
    yield put({ type: "API_ERROR", payload: error })
  }
}

export function* homeScreenDataWatcher() {
  yield takeLatest(GET_HOME_SCREEN_DATA, homeScreenDataWorker)
}
export function* deliveryScreenDataWorker() {
  try {
    const userDetails = JSON.parse(yield call(getLoyaltyId))
    const responce = yield call(
      axios.get,
      `${APIS.GET_DELIVERY_SCREEN_DATA}/?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    console.log("GET_HOME_SCREEN_DATA", responce)

    yield put({ type: "GET_DELIVERY_DATA_SUCCESS", payload: responce.data })
  } catch (error) {
    console.log("error", error)
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* deliveryScreenDataWatcher() {
  yield takeLatest(GET_DELIVERY_DATA, deliveryScreenDataWorker)
}

export function* deliveryScreenDataStepsWorker() {
  try {
    const userDetails = JSON.parse(yield call(getLoyaltyId))
    const responce = yield call(
      axios.get,
      `${APIS.GET_DELIVERY_SCREEN_DATA_STEPS}/?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    console.log("setting api response", responce)

    yield put({ type: "GET_DELIVERY_DATA_STEPS_SUCCESS", payload: responce.data })
  } catch (error) {
    yield put({ type: GET_DELIVERY_DATA_STEPS_ERROR })
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* deliveryScreenDataStepsWatcher() {
  yield takeLatest(GET_DELIVERY_DATA_STEPS, deliveryScreenDataStepsWorker)
}

export function* deleteCardDataStepsWorker(action) {
  try {
    const userDetails = JSON.parse(yield call(getLoyaltyId))

    const requestOptions = yield dataAppender([
      { LoyaltyId: userDetails.details.LoyaltyId },
      { CardId: action.payload },
      { token: userDetails.token },
    ])

    const responce = yield call(async () => {
      return fetch(APIS.DELETE_CARD, requestOptions).then(response => response.json())
    })
    if (responce.message == "success") {
      yield put({ type: DELETE_CARD_SUCCESS, payload: responce.data })
    } else {
      yield put({ type: DELETE_CARD_ERROR })
    }
    // console.log("DELETE_CARD response", responce)
  } catch (error) {
    yield put({ type: DELETE_CARD_ERROR })
  }
}
export function* deleteCardStepsWatcher() {
  yield takeLatest(DELETE_CARD_REQUEST, deleteCardDataStepsWorker)
}
