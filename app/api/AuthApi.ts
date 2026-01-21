import {
  API_URL,
  organization_id,
  channel_id,
  LoyaltyId,
  voc_key,
} from "../components/utils/appConstants"

export const genrateToken = () => {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  }
  const token = fetch(
    `${API_URL}auth/GenerateToken?organization_id=${organization_id}&voc_key=${voc_key}&channel_id=${channel_id}&LoyaltyId=${LoyaltyId}`,
    requestOptions,
  )
    .then(response => response.json())
    .then(result => console.log(result))
    .catch(error => console.log("error", error))
}
