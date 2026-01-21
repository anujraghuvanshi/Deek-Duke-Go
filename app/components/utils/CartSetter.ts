import AsyncStorage from "@react-native-community/async-storage"
// import { AsyncStorage } from "react-native"
import axios from "axios"
import { APIS, ORGANIZATION_ID, VOC_KEY, CHANNEL_ID, LOYALTY_ID } from "../../api/ApiList"
//import { useDispatch } from "react-redux"
//import { logoutUser } from "../../redux/actions"
//const dispatch = useDispatch()
var stringify = require("json-stringify-safe")

export async function getOrderItems() {
  return await getKey("orderItems")
}
export async function setOrderItems(items: any) {
  return await setKey("orderItems", items)
}
/* 
export async function setOrderItems(value: any) {
  const previousItems = await getKey("orderItems")
  if (previousItems) {
    const previousOrderItemsJson = JSON.parse(JSON.parse(previousItems))
    let exist = false
    previousOrderItemsJson.map((val, index) => {
      if (val.title === value.title) {
        exist = true
      }
    })
    
    if (!exist) {
      previousOrderItemsJson.push(value)
    }
    await setKey("orderItems", JSON.stringify(previousOrderItemsJson))
  } else {
    await setKey("orderItems", JSON.stringify([value]))
  }
  
} */

export async function emptyCart() {
  await AsyncStorage.removeItem("orderItems")
}

export function cartCount() {
  return Promise.resolve(getOrderItems())
}

const setKey = async (key: string, value: any) => {
  console.log("====== ===============", value)
  //console.log("valuevalue<<><>>", value, "KEY", key)

  try {
    await AsyncStorage.setItem(key, stringify(value))
  } catch (error) {
    console.log("on errrrrrrrr", error)
  }
}

export async function cartIncreaseDecreaseItem(itemId: number, qty: number) {
  const previousItems = await getKey("orderItems")
  if (previousItems) {
    let updatedItem = {}
    const previousOrderItemsJson = JSON.parse(JSON.parse(previousItems))

    var foundIndex = previousOrderItemsJson.findIndex(item => item.id == itemId)
    updatedItem = previousOrderItemsJson[foundIndex]
    //@ts-ignore
    updatedItem.qty = qty
    previousOrderItemsJson[foundIndex] = updatedItem
    await setKey("orderItems", JSON.stringify(previousOrderItemsJson))
  }
}
export async function cartDeleteItem(itemId: number) {
  const previousItems = await getKey("orderItems")
  const previousOrderItemsJson = JSON.parse(JSON.parse(previousItems))
  var foundIndex = previousOrderItemsJson.findIndex(item => item.id == itemId)
  previousOrderItemsJson.splice(foundIndex, 1)
  await setKey("orderItems", JSON.stringify(previousOrderItemsJson))
}

export async function markItemFav(itemId: number) {
  const previousItems = await getKey("orderItems")
  let updatedItem = {}
  const previousOrderItemsJson = JSON.parse(JSON.parse(previousItems))
  var foundIndex = previousOrderItemsJson.findIndex(item => item.id == itemId)
  updatedItem = previousOrderItemsJson[foundIndex]
  //@ts-ignore
  updatedItem.isFav = !updatedItem.isFav
  previousOrderItemsJson[foundIndex] = updatedItem
  await setKey("orderItems", JSON.stringify(previousOrderItemsJson))
}
export async function markItemsFav(itemIds: any[]) {
  await setKey("favItems", itemIds)
}
export async function favItemsDetail(itemDetails: any[]) {
  await setKey("favItemsDetail", itemDetails)
}
export async function getfavItemsDetail() {
  return await getKey("favItemsDetail")
}
export async function getFavItems() {
  return await getKey("favItems")
}
export async function loadFavItems() {
  const ItemsJson = JSON.parse(JSON.parse(await getKey("orderItems")))
  let favItemsArray = []
  if (!ItemsJson) {
    return []
  }
  ItemsJson.map((val, index) => {
    //pusing name for now,
    // later it will be chnaged to ID
    if (val.isFav) favItemsArray.push(val.title)
  })
  return favItemsArray
}

const getKey = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key)

    if (value !== null) {
      return value
    } else {
      return false
    }
  } catch (e) {
    // error reading value
  }
}

export const getLoyaltyId = () => {
  return getKey("userDetail")
}
export const getScanToken = () => {
  return AsyncStorage.getItem("scanToken")
}
export const getToken = async () => {
  //  await AsyncStorage.removeItem("token")
  const token = await getKey("token")
  if (token) {
    return token.replace(/"/g, "")
  }
  const respo = await setToken()
  console.log("respo GET TOKEN ", respo)

  //@ts-ignore
  return await getKey("token")
  //return token.replace(/"/g, "")
}

export const fetchToken = async () => {
  // await AsyncStorage.removeItem("token")
  const token = await getKey("token")
  return token
}

export const setToken = async () => {
  try {
    const respo = axios.get(
      `${APIS.GET_TOKEN}?organization_id=${ORGANIZATION_ID}&voc_key=${VOC_KEY}&channel_id=${CHANNEL_ID}`,
    )

    const tokn = respo.then(async respo => {
      await setKey("token", respo.data.token.replace(/"/g, ""))
    })
    return tokn
  } catch (error) {}
  //const token = await setKey("token", "sd")
}
export const setUserDetail = async (key, val) => {
  try {
    await setKey(key, val)
    // console.log("response fron get token", respo);
  } catch (error) {}
  //const token = await setKey("token", "sd")
}
export const getUserData = async (key: string) => {
  try {
    let data = await getKey(key)
    if (data) {
      let res = JSON.parse(data)
      return res
    }
    // console.log("response fron get token", respo);
  } catch (error) {}
  //const token = await setKey("token", "sd")
}
export const clearAsyncStorage = async () => {
  await AsyncStorage.clear()
}

export async function setCartItems(items: any[]) {
  await setKey("CartItems", items)
}
export async function setCartSubtotal(item: any) {
  await setKey("CartSubtotal", item)
}
export async function getCartSubtotal() {
  return await getKey("CartSubtotal")
}
export async function getCartItems() {
  return await getKey("CartItems")
}

export async function setCartCount(count: number) {
  await setKey("cartCount", count)
}
export async function getCartCount() {
  return await getKey("cartCount")
}

export async function setFirebaseTokens(token: any) {
  return setKey("firebaseToken", token)
}

export async function getFirebaseToken() {
  return getKey("firebaseToken")
}

export async function clearSomedataOfCart() {
  await AsyncStorage.removeItem("cartCount")
  await AsyncStorage.removeItem("CartItems")
  await AsyncStorage.removeItem("favItemsDetail")
  await AsyncStorage.removeItem("favItems")
  await AsyncStorage.removeItem("CartSubtotal")
}


export const getInitialToken = async () => {

  const token = await getKey("initial_token")

  if (token) {
    return token.replace(/"/g, "")
  }
  const respo = await setInitiaToken()
  console.log("respo GET TOKEN ", respo)

  //@ts-ignore
  return await getKey("initial_token")
}

export const setInitiaToken = async () => {
  try {
    
    const respo = axios.get(
      `${APIS.GET_TOKEN}?organization_id=${ORGANIZATION_ID}&voc_key=${VOC_KEY}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}`,
    )
    const token = respo.then(async respo => {
      await setKey("initial_token", respo.data.token.replace(/"/g, ""))
    })
    return token
  } catch (error) {
    console.log('Error in get set token', error)
  }
}
