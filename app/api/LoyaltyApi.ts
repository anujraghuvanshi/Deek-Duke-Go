import { APIS, ORGANIZATION_ID, VOC_KEY, CHANNEL_ID, LOYALTY_ID, TOKEN } from "./ApiList"
import AsyncStorage from "@react-native-community/async-storage"

export const wheelSpinnerApi = async (wheelID: any) => {
  let userData = await AsyncStorage.getItem("userDetail")
  const userDetails = JSON.parse(userData)

  const token = await AsyncStorage.getItem("scanToken")
  const requestOptions = new FormData()
  requestOptions.append("OrgId", ORGANIZATION_ID)
  requestOptions.append("ChannelId", CHANNEL_ID)
  requestOptions.append("LoyaltyId", userDetails?.details?.LoyaltyId)
  requestOptions.append("WheelId", wheelID)

  return fetch(`${APIS.SPIN_WHEEL_WINNER}`, {
    method: "POST",
    headers: {
      Authorization: `${token}`,
    },
    body: requestOptions,
  })
    .then(response => {
      return response.json()
    })
    .then(responseData => {
      console.log(responseData)
      return responseData
    })
    .catch(err => {
      console.log("fetch error" + err)
    })
}

export const getSpinWheelApi = async ({latitude = '', longitude = ''}) => {

  let userData = await AsyncStorage.getItem("userDetail")
  const userDetails = JSON.parse(userData)
  const token = await AsyncStorage.getItem("scanToken")

  return fetch(
    `${APIS.SPIN_WHEEL}LoyaltyId=${userDetails.details.LoyaltyId}&Lat=${latitude}&Lng=${longitude}`,
    {
      method: "GET",
      headers: {
        Authorization: `${token}`,
      },
    },
  )
    .then(response => {
      return response.json()
    })
    .then(responseData => {
      console.log(responseData)
      return responseData
    })
    .catch(err => {
      console.log("fetch error" + err)
    })
}
