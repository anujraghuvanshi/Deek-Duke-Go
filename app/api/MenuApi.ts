import { APIS, ORGANIZATION_ID, CHANNEL_ID, LOYALTY_ID } from "../api/ApiList"

import { getInitialToken } from "../components/utils/CartSetter"

export const loadCategories = async () => {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  }

  const token = await getInitialToken()

  const cat = fetch(
    `${APIS.CATEGORIES_GET}?token=${token}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}`,
    requestOptions,
  )
  return Promise.resolve(cat.then(response => response.json()))
}

export const loadMenuitems = async (token: string) => {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  }
  const apiToken = await getInitialToken()
  const menuitems = fetch(
    `${APIS.GET_MENU_ITEMS}?token=${apiToken}&organization_id=${ORGANIZATION_ID}&channel_id=${CHANNEL_ID}&LoyaltyId=${LOYALTY_ID}`,
    requestOptions,
  )
  return Promise.resolve(menuitems.then(response => response.json()))
    /*.then(response => response.json())
      .then(result => console.log(result))
      .catch(error => console.log("error", error))*/
}
