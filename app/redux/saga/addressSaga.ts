import { call, put, takeLatest } from "redux-saga/effects"
import axios from "axios"
import {
  ADD_ADDRESS,
  EDIT_ADDRESS,
  DELETE_ADDRESS,
  GET_ADDRESS,
  GET_ADDRESS_TYPE,
  GET_CITIES_PROVINCES,
  GET_CITIES_PROVINCES_SUCCESS,
  ADD_ADDRESS_ERROR,
  EDIT_ADDRESS_SUCCESS,
  EDIT_ADDRESS_ERROR,
  DELETE_ADDRESS_REQUEST,
  DELETE_ADDRESS_ERROR,
  DELETE_ADDRESS_SUCCESS,
} from "../actionTypes"
import { APIS, ORGANIZATION_ID, CHANNEL_ID, API_STATUS_OK } from "../../api/ApiList"
import { dataAppender } from "../../api/RequestMaker"
import { getLoyaltyId, getToken } from "../../components/utils/CartSetter"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import { RootNavigation } from "../../navigation"
import store from "../store"
import { deleveryScreenDataSteps } from "../actions"

//------- ADD NEW ADDRESS---------

export function* AddAddressWorker(action) {
  const { AddressType, state, Name, apartNo, addressLine, company, geo } = action.payload
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  const requestOptions = yield dataAppender([
    { LoyaltyId: parseInt(userDetails.details.LoyaltyId) },
    { AddressType: Number(AddressType) },
    { Name },
    { IsDefault: 1 },
    { AptNumber: addressLine },
    { Line1: Name },
    { Line2: apartNo },
    { PhoneCode: userDetails.details.FullMobile.slice(0, 3) },
    { Phone: userDetails.details.FullMobile.slice(3) },
    { CityId: state.ID },
    { State: state.CityCode },
    { Company: company },
    { token: userDetails.token },
    { XLocation: geo.latitude },
    { YLocation: geo.longitude },
  ])
  /* console.log("response address", action)
  return */

  const requestOptions1 = new FormData()
  requestOptions1.append("LoyaltyId", parseInt(userDetails.details.LoyaltyId))
  requestOptions1.append("AddressType", Number(AddressType))
  requestOptions1.append("Name", Name)
  requestOptions1.append("IsDefault", 1)
  requestOptions1.append("AptNumber", addressLine)
  requestOptions1.append("Line1", Name)
  requestOptions1.append("Line2", apartNo)
  requestOptions1.append("PhoneCode", userDetails.details.FullMobile.slice(0, 3))
  requestOptions1.append("Phone", userDetails.details.FullMobile.slice(3))
  requestOptions1.append("CityId", state.ID)
  requestOptions1.append("State", state.CityCode)
  requestOptions1.append("Company", company)
  requestOptions1.append("token", userDetails.token)
  requestOptions1.append("XLocation", geo.latitude)
  requestOptions1.append("YLocation", geo.longitude)
  requestOptions1.append("organization_id", ORGANIZATION_ID)
  requestOptions1.append("channel_id", CHANNEL_ID)

  console.log("requestOptions", requestOptions)

  try {
    const responce = yield call(async () => {
      return fetch(APIS.ADD_DELEIVERY_ADDRESS, {
        method: "POST",
        body: requestOptions1,
      }).then(response => response.json())
    })
    console.log("response address", responce)

    if (responce.message == "success") {
      yield put({ type: "ADD_ADDRESS_SUCCESS", payload: { responce, action } })
      AlertHelper.show("success", "success", "delivery address is added successfully")

      RootNavigation.navigate("Address", { newAddress: responce && responce.DeliveryAddressId })
    } else {
      yield put({ type: ADD_ADDRESS_ERROR })
      AlertHelper.show("error", "Error", "try again later")

      yield put({ type: "API_ERROR", payload: responce })
    }
  } catch (error) {
    yield put({ type: ADD_ADDRESS_ERROR })
    AlertHelper.show("error", "Error", "try again later")
  }
}
export function* addAddressWatcher() {
  yield takeLatest(ADD_ADDRESS, AddAddressWorker)
}

// ---------- EDIT ADDRESS----------------

export function* editAddressWorker(action) {
  const { AddressType, state, Name, apartNo, addressLine, company, addressID, geo } = action.payload

  const userDetails = JSON.parse(yield call(getLoyaltyId))
  // console.log("action.payload edit", userDetails)
  const requestOptions = yield dataAppender([
    { ID: addressID },
    { LoyaltyId: userDetails.details.LoyaltyId },
    { token: userDetails.token },
    { AddressType: Number(AddressType) },
    { Name },
    { IsDefault: 1 },
    { AptNumber: addressLine },
    { Line1: Name },
    { Line2: apartNo },
    // { AptNumber: apartNo },

    // { Line1: addressLine },
    // { Line2: addressLine },
    { PhoneCode: userDetails.details.FullMobile.slice(0, 3) },
    { Phone: userDetails.details.FullMobile.slice(3) },
    { CityId: state.ID },
    { Company: company },
    { XLocation: geo.latitude },
    { YLocation: geo.longitude },
  ])

  console.log("requestOptions", requestOptions)

  try {
    const responce = yield call(async () => {
      return fetch(APIS.EDIT_DELIVERY_ADDRESS, await requestOptions).then(response =>
        response.json(),
      )
    })
    console.log("responce edit address", responce)

    if (responce.message == "success") {
      yield put({ type: EDIT_ADDRESS_SUCCESS })
      AlertHelper.show("success", "success", "delivery address is added successfully")
      // RootNavigation.navigate("Address",{newAddress: undefined})
      RootNavigation.navigate("Address", { newAddress: addressID })
    } else {
      yield put({ type: EDIT_ADDRESS_ERROR })
      AlertHelper.show("error", "Error", "try again later")
    }
  } catch (error) {
    console.log("edit address error", error)
    yield put({ type: EDIT_ADDRESS_ERROR })

    AlertHelper.show("error", "Error", "try again later")
  }
}

export function* editAddressWatcher() {
  yield takeLatest(EDIT_ADDRESS, editAddressWorker)
}

export function* getAddressWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))

  try {
    const responce = yield call(
      axios.get,
      `${APIS.GET_ADDRESSES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    console.log("responce from address", responce)
    if (responce.status === API_STATUS_OK) {
      yield put({ type: "GET_ADDRESS_SUCCESS", payload: responce.data.data })
    }
  } catch (error) {
    console.log("error", error.response, error)
    yield put({ type: "GET_ADDRESS_ERROR", payload: error })
  }
}
export function* getAddressWatcher() {
  yield takeLatest(GET_ADDRESS, getAddressWorker)
}
export function* getAddressTypeWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  try {
    const responce = yield call(
      axios.get,
      `${APIS.GET_ADDRESS_TYPES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    console.log("-->>", responce)
    yield put({ type: "GET_ADDRESS_TYPE_SUCCESS", payload: responce.data.data })
  } catch (error) {
    //console.log("error", error)
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* getAddressTypeWatcher() {
  yield takeLatest(GET_ADDRESS_TYPE, getAddressTypeWorker)
}
export function* getCitiesProvincesWorker() {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  try {
    const responce = yield call(
      axios.get,
      `${APIS.GET_PROVINCES_CITIES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
    )
    // console.log("city pr", responce)
    yield put({ type: "GET_CITIES_PROVINCES_SUCCESS", payload: responce.data.data })
  } catch (error) {
    console.log("error", error)
    yield put({ type: "API_ERROR", payload: error })
  }
}
export function* getCitiesProvincesWatcher() {
  yield takeLatest(GET_CITIES_PROVINCES, getCitiesProvincesWorker)
}

// ------ DELETE ADDRESS-------

export function* removeSelectedAddress(action) {
  const userDetails = JSON.parse(yield call(getLoyaltyId))
  const requestOptions = dataAppender([
    { token: userDetails.token },
    { LoyaltyId: userDetails.details.LoyaltyId },
    { ID: action.payload },
  ])

  try {
    const responce = yield call(async () => {
      return fetch(APIS.DELETE_DELIVERY_ADDRESS, await requestOptions).then(response =>
        response.json(),
      )
    })

    if (responce.message == "success") {
      yield put({ type: DELETE_ADDRESS_SUCCESS })

      store.dispatch(deleveryScreenDataSteps())
    } else {
      yield put({ type: DELETE_ADDRESS_ERROR })
      AlertHelper.show("error", "Error", "try again later")
    }
  } catch (error) {
    yield put({ type: DELETE_ADDRESS_ERROR })
    AlertHelper.show("error", "Error", "try again later")
  }
}

export function* deleteAddressWatcher() {
  yield takeLatest(DELETE_ADDRESS_REQUEST, removeSelectedAddress)
}

// import { Alert } from "react-native"
// import { call, put, takeLatest } from "redux-saga/effects"
// import axios from "axios"
// import {
//   ADD_ADDRESS,
//   EDIT_ADDRESS,
//   DELETE_ADDRESS,
//   GET_ADDRESS,
//   GET_ADDRESS_TYPE,
//   GET_CITIES_PROVINCES,
//   GET_CITIES_PROVINCES_SUCCESS,
//   ADD_ADDRESS_ERROR,
//   EDIT_ADDRESS_SUCCESS,
//   EDIT_ADDRESS_ERROR,
//   DELETE_ADDRESS_REQUEST,
//   DELETE_ADDRESS_ERROR,
//   DELETE_ADDRESS_SUCCESS,
// } from "../actionTypes"
// import { APIS, ORGANIZATION_ID, CHANNEL_ID, API_STATUS_OK } from "../../api/ApiList"
// import { dataAppender } from "../../api/RequestMaker"
// import { getLoyaltyId, getToken } from "../../components/utils/CartSetter"
// import { AlertHelper } from "../../components/alertHelper/AlertHelper"
// import { RootNavigation } from "../../navigation"
// import store from "../store"
// import { deleveryScreenDataSteps } from "../actions"

// //------- ADD NEW ADDRESS---------

// export function* AddAddressWorker(action) {
//   const { AddressType, state, Name, apartNo, addressLine, company, geo } = action.payload
//   const userDetails = JSON.parse(yield call(getLoyaltyId))

//   const requestOptions = yield dataAppender([
//     { LoyaltyId: userDetails.details.LoyaltyId },
//     { AddressType: Number(AddressType) },
//     { Name },
//     { IsDefault: 1 },
//     { AptNumber: addressLine },
//     { Line1: Name },
//     { Line2: apartNo },
//     { PhoneCode: userDetails.details.FullMobile.slice(0, 3) },
//     { Phone: userDetails.details.FullMobile.slice(3) },
//     { CityId: state.ID },
//     { State: state.CityCode },
//     { Company: company },
//     { token: userDetails.token },
//     { XLocation: geo.latitude },
//     { YLocation: geo.longitude },
//   ])

//   const requestOptions1 = new FormData()
//   requestOptions1.append("token", userDetails.token)
//   requestOptions1.append("LoyaltyId", parseInt(userDetails.details.LoyaltyId))
//   requestOptions1.append("AddressType", Number(AddressType))
//   requestOptions1.append("Name", Name)
//   requestOptions1.append("IsDefault", 1)
//   requestOptions1.append("AptNumber", addressLine)
//   requestOptions1.append("Line1", Name)
//   requestOptions1.append("Line2", apartNo)
//   requestOptions1.append("PhoneCode", parseInt(userDetails.details.FullMobile.slice(0, 3)))
//   requestOptions1.append("Phone", parseInt(userDetails.details.FullMobile.slice(3)))
//   requestOptions1.append("CityId", state.ID)
//   requestOptions1.append("State", state.CityCode)
//   requestOptions1.append("Company", company)
//   requestOptions1.append("XLocation", geo.latitude)
//   requestOptions1.append("YLocation", geo.longitude)
//   requestOptions1.append("organization_id", ORGANIZATION_ID)
//   requestOptions1.append("channel_id", CHANNEL_ID)

//   Alert.alert(
//     typeof userDetails.details.FullMobile.slice(0, 3) +
//       "--" +
//       typeof userDetails.details.FullMobile.slice(3),
//   )

//   /* console.log("response address", action)
//   return */

//   console.log("requestOptions", requestOptions)

//   try {
//     const responce = yield call(async () => {
//       return fetch(APIS.ADD_DELEIVERY_ADDRESS, {
//         method: "POST",
//         body: requestOptions1,
//       }).then(response => response.json())
//     })
//     console.log("response address", responce)

//     if (responce.message == "success") {
//       yield put({ type: "ADD_ADDRESS_SUCCESS", payload: { responce, action } })
//       AlertHelper.show("success", "success", "delivery address is added successfully")

//       RootNavigation.navigate("Address", { newAddress: responce && responce.DeliveryAddressId })
//     } else {
//       yield put({ type: ADD_ADDRESS_ERROR })
//       AlertHelper.show("error", "Error", "try again later")

//       yield put({ type: "API_ERROR", payload: responce })
//     }
//   } catch (error) {
//     yield put({ type: ADD_ADDRESS_ERROR })
//     AlertHelper.show("error", "Error", "try again later")
//   }
// }
// export function* addAddressWatcher() {
//   yield takeLatest(ADD_ADDRESS, AddAddressWorker)
// }

// // ---------- EDIT ADDRESS----------------

// export function* editAddressWorker(action) {
//   const { AddressType, state, Name, apartNo, addressLine, company, addressID, geo } = action.payload

//   const userDetails = JSON.parse(yield call(getLoyaltyId))
//   // console.log("action.payload edit", userDetails)
//   const requestOptions = yield dataAppender([
//     { ID: addressID },
//     { LoyaltyId: userDetails.details.LoyaltyId },
//     { token: userDetails.token },
//     { AddressType: Number(AddressType) },
//     { Name },
//     { IsDefault: 1 },
//     { AptNumber: addressLine },
//     { Line1: Name },
//     { Line2: apartNo },
//     // { AptNumber: apartNo },

//     // { Line1: addressLine },
//     // { Line2: addressLine },
//     { PhoneCode: userDetails.details.FullMobile.slice(0, 3) },
//     { Phone: userDetails.details.FullMobile.slice(3) },
//     { CityId: state.ID },
//     { Company: company },
//     { XLocation: geo.latitude },
//     { YLocation: geo.longitude },
//   ])

//   console.log("requestOptions", requestOptions)

//   try {
//     const responce = yield call(async () => {
//       return fetch(APIS.EDIT_DELIVERY_ADDRESS, await requestOptions).then(response =>
//         response.json(),
//       )
//     })
//     console.log("responce edit address", responce)

//     if (responce.message == "success") {
//       yield put({ type: EDIT_ADDRESS_SUCCESS })
//       AlertHelper.show("success", "success", "delivery address is added successfully")
//       // RootNavigation.navigate("Address",{newAddress: undefined})
//       RootNavigation.navigate("Address", { newAddress: addressID })
//     } else {
//       yield put({ type: EDIT_ADDRESS_ERROR })
//       AlertHelper.show("error", "Error", "try again later")
//     }
//   } catch (error) {
//     console.log("edit address error", error)
//     yield put({ type: EDIT_ADDRESS_ERROR })

//     AlertHelper.show("error", "Error", "try again later")
//   }
// }

// export function* editAddressWatcher() {
//   yield takeLatest(EDIT_ADDRESS, editAddressWorker)
// }

// export function* getAddressWorker() {
//   const userDetails = JSON.parse(yield call(getLoyaltyId))

//   try {
//     const responce = yield call(
//       axios.get,
//       `${APIS.GET_ADDRESSES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
//     )
//     console.log("responce from address", responce)
//     if (responce.status === API_STATUS_OK) {
//       yield put({ type: "GET_ADDRESS_SUCCESS", payload: responce.data.data })
//     }
//   } catch (error) {
//     console.log("error", error.response, error)
//     yield put({ type: "GET_ADDRESS_ERROR", payload: error })
//   }
// }
// export function* getAddressWatcher() {
//   yield takeLatest(GET_ADDRESS, getAddressWorker)
// }
// export function* getAddressTypeWorker() {
//   const userDetails = JSON.parse(yield call(getLoyaltyId))
//   try {
//     const responce = yield call(
//       axios.get,
//       `${APIS.GET_ADDRESS_TYPES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
//     )
//     console.log("-->>", responce)
//     yield put({ type: "GET_ADDRESS_TYPE_SUCCESS", payload: responce.data.data })
//   } catch (error) {
//     //console.log("error", error)
//     yield put({ type: "API_ERROR", payload: error })
//   }
// }
// export function* getAddressTypeWatcher() {
//   yield takeLatest(GET_ADDRESS_TYPE, getAddressTypeWorker)
// }
// export function* getCitiesProvincesWorker() {
//   const userDetails = JSON.parse(yield call(getLoyaltyId))
//   try {
//     const responce = yield call(
//       axios.get,
//       `${APIS.GET_PROVINCES_CITIES}?token=${userDetails.token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${userDetails.details.LoyaltyId}`,
//     )
//     // console.log("city pr", responce)
//     yield put({ type: "GET_CITIES_PROVINCES_SUCCESS", payload: responce.data.data })
//   } catch (error) {
//     console.log("error", error)
//     yield put({ type: "API_ERROR", payload: error })
//   }
// }
// export function* getCitiesProvincesWatcher() {
//   yield takeLatest(GET_CITIES_PROVINCES, getCitiesProvincesWorker)
// }

// // ------ DELETE ADDRESS-------

// export function* removeSelectedAddress(action) {
//   const userDetails = JSON.parse(yield call(getLoyaltyId))
//   const requestOptions = dataAppender([
//     { token: userDetails.token },
//     { LoyaltyId: userDetails.details.LoyaltyId },
//     { ID: action.payload },
//   ])

//   try {
//     const responce = yield call(async () => {
//       return fetch(APIS.DELETE_DELIVERY_ADDRESS, await requestOptions).then(response =>
//         response.json(),
//       )
//     })

//     if (responce.message == "success") {
//       yield put({ type: DELETE_ADDRESS_SUCCESS })

//       store.dispatch(deleveryScreenDataSteps())
//     } else {
//       yield put({ type: DELETE_ADDRESS_ERROR })
//       AlertHelper.show("error", "Error", "try again later")
//     }
//   } catch (error) {
//     yield put({ type: DELETE_ADDRESS_ERROR })
//     AlertHelper.show("error", "Error", "try again later")
//   }
// }

// export function* deleteAddressWatcher() {
//   yield takeLatest(DELETE_ADDRESS_REQUEST, removeSelectedAddress)
// }
