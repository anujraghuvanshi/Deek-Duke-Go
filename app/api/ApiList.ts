export const DOMAIN = "https://mcp.agora.ventures/"
export const BASE_URL = `${DOMAIN}api/`
export const NEWDOMAIN = "https://api.agora.ventures/"
export const TOKEN =
  "eyJ0eXAiOiJqd3QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdhbml6YXRpb25faWQiOiIxMDA2NSIsImNoYW5uZWxfaWQiOiIxIiwibG95YWx0eV9pZCI6IjIxNDM1In0.vKmZXTnsXykMwVqMWz49FNZv8idKYvheDTcyQED0I0o"
// "eyJ0eXAiOiJqd3QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdhbml6YXRpb25faWQiOiIxMDA2NSIsImNoYW5uZWxfaWQiOiIxIiwibG95YWx0eV9pZCI6IjIxNDM1In0.vKmZXTnsXykMwVqMWz49FNZv8idKYvheDTcyQED0I0o"
export const TOKEN1 =
  "eyJ0eXAiOiJqd3QiLCJhbGciOiJIUzI1NiJ9.eyJvcmdhbml6YXRpb25faWQiOiIxMDA2NSIsImNoYW5uZWxfaWQiOiIxIn0.d5LzGcgPCBfumNUaT51C_Yg4RhE9WND3vt4DsuZuEbM"
export const ORGANIZATION_ID = 10065 // 23
export const TIME_OUT = 25000
export const VOC_KEY = "C7lMNjn4dd" //"C7lMNjn4" //"C7lMNjn4dd" // "C7lMNo9I8"
export const CHANNEL_ID = 8
// export const TIME_OUT = 1000;
export const CURRENCY = "LBP"
export const LOYALTY_ID = 21435 //9135
export const API_STATUS_OK = 200
export const API_STATUS_NOT_OK = 400
export const APIS = {
  GET_TOKEN: `${BASE_URL}auth/GenerateToken`,
  LOGIN_POST: `${BASE_URL}auth/Login`,
  REGISTER_USER: `${BASE_URL}auth/Register`,
  SIGNUP_POST: `${BASE_URL}auth/Signup`,
  SIGNUP_CONFIRMATION: `${BASE_URL}auth/SignupConfirmation`,
  CATEGORIES_GET: `${BASE_URL}menu/GetCategories`,
  GET_MENU_ITEMS: `${BASE_URL}menu/GetMenuItems`,
  MEALS_GET: `${BASE_URL}items/GetMeals`,
  USUAL_MEALS_GET: `${BASE_URL}orders/GetUsual`,
  GET_ORDER_COUNT: `${BASE_URL}orders/GetOrdersHistory`,
  GET_SPECIAL_INSTRUCTIONS: `${BASE_URL}orders/GetSpecialInstructions`,
  RESENDCODE_POST: `${BASE_URL}auth/ResendSMS`,
  GET_ADDRESS_TYPES: `${BASE_URL}addresses/getAddressTypes`,
  GET_ADDRESSES: `${BASE_URL}addresses/get`,
  ADD_DELEIVERY_ADDRESS: `${BASE_URL}addresses/add`,
  EDIT_DELIVERY_ADDRESS: `${BASE_URL}addresses/edit`,
  DELETE_DELIVERY_ADDRESS: `${BASE_URL}addresses/delete`,
  PUT_ORDER: `${BASE_URL}orders/Save`,
  SEND_AMOUNT: `${BASE_URL}auth/SendAmount`,
  GET_PROVINCES_CITIES: `${BASE_URL}geo/get`,
  GET_CUSTOMER_DETAILS: `${BASE_URL}auth/GetCustomerDetails`,
  GET_TRACK_ORDERS: `${BASE_URL}orders/GetTrackOrders`,
  GET_CHECKOUT_TOKENS: `${BASE_URL}checkout/token`,
  GET_MONTHLY_LOYALTY_TIERS: `${BASE_URL}auth/GetMonthlyLoyaltyTiers`,
  GET_ALL_NOTIFICATIONS: `${BASE_URL}notifications/Get`,
  RECEIVED_AMOUNT_CONFIRMATION: `${BASE_URL}auth/ConfirmNotification`,
  UPDATE_NOTIFICATION_STATUS: `${BASE_URL}auth/UpdateNotificationStatus`,
  GET_BRANCHES: `${BASE_URL}branches/get`,
  GET_VOUCHERS: `${BASE_URL}vouchers/GetVoucher`,
  GET_CURRENCY: `${BASE_URL}auth/GetCurrency`,
  SEND_SCANQR_DETAIL: `${BASE_URL}orders/Scan`,
  INSERT_PAYMENT_PARTS: `${BASE_URL}payment/InsertPaymentParts`,
  EDIT_ACCOUNT: `${BASE_URL}auth/EditAccount`,
  CONTACT_US: `${BASE_URL}settings/ContactUs`,
  GET_CONTACT_INFO: `${BASE_URL}settings/GetContactInfo`,
  GET_FREE_STARTER: `${BASE_URL}items/GetFreeStarter`,
  FB_CONNECT: `${BASE_URL}challenges/FbConnect`,
  SEND_TO_FRIEND: `${BASE_URL}vouchers/SendToFriend`,
  SEND_TO_FRIEND_RESPONSE: `${BASE_URL}vouchers/SendToFriendResponse`,
  CANCEL_ORDER: `${BASE_URL}orders/CancelOrder`,
  SPREAD_THE_WORD: `${BASE_URL}games/spreadtheword`,
  PAYMENT: `${BASE_URL}gateway/`,
  GET_PAYMENT_METHODS: `${BASE_URL}orders/GetPaymentMethods`,
  GET_HOME_SCREEN_DATA: `${BASE_URL}settings/GetHomeScreenData`,
  GET_DELIVERY_SCREEN_DATA: `${BASE_URL}settings/GetDeliveryScreenData`,
  GET_DELIVERY_SCREEN_DATA_STEPS: `${BASE_URL}settings/GetDeliveryScreenData`,
  SEND_FIREBASE_TOKEN: `${BASE_URL}auth/SetPush`,
  SAVE_FAVORITE_ITEM: `${BASE_URL}items/SaveFavoriteItem`,
  DELETE_FAVORITE_ITEM: `${BASE_URL}items/DeleteFavoriteItem`,
  GET_FAVORITE_ITEM: `${BASE_URL}items/GetFavoriteItems`,
  GET_DINEIN_SCAN: `${BASE_URL}dinein/GetDineinScreenData`,
  DINEIN_SCAN: `${BASE_URL}dinein/scan`,
  DELETE_CARD: `${BASE_URL}customers/DeleteCreditCard`,
  LOYALITY_INFO: `${NEWDOMAIN}loyalty/corner/details`,
  LOYALITY: `${BASE_URL}loyalty/corner`,
  // LOYALITY_SEND_AMOUNT: `${BASE_URL}loyalty/send-amount`,
  LOYALITY_SEND_AMOUNT: `${NEWDOMAIN}loyalty/amount/send`,
  LOYALITY_SEND_VOUCHER: `${NEWDOMAIN}loyalty/voucher/send`,

  // LOYALITY_SEND_VOUCHER: `${BASE_URL}loyalty/send-voucher`,
  LOYALITY_CONFIRM_SHARED: `${BASE_URL}loyalty/confirm-shared`,
  SCAN_BILL: `${NEWDOMAIN}dine-in/scan`,
  DINEIN_PAYMENT: `${NEWDOMAIN}dinein/Payment`,
  SPREAD_WORD: `${NEWDOMAIN}/games/spread-the-word`,
  FB_LOGIN: `${NEWDOMAIN}games/facebook/connect`,
  PROMO_CODE: `${BASE_URL}/promos/check`,
  GENERATE_TOKEN_SCAN: `${NEWDOMAIN}/auth/GenerateToken`,
  LOYALTY_CORNER: `${NEWDOMAIN}/loyalty/corner?OrgId=${ORGANIZATION_ID}&ChannelId=${CHANNEL_ID}&`,
  BOOST_STARTS: `${NEWDOMAIN}/games?OrgId=${ORGANIZATION_ID}&ChannelId=${CHANNEL_ID}&`,
  SPIN_WHEEL: `${NEWDOMAIN}/games/wheel/config/?OrgId=${ORGANIZATION_ID}&ChannelId=${CHANNEL_ID}&`,
  SPIN_WHEEL_WINNER: `${NEWDOMAIN}/games/wheel/spin`,
  DINE_IN_PAYMENT: `${NEWDOMAIN}dine-in/payment`,
  SEND_MONEY: `${NEWDOMAIN}loyalty/amount/send`,
  GET_VOUCHER_LIST: `${NEWDOMAIN}loyalty/vouchers/list?OrgId=${ORGANIZATION_ID}&ChannelId=${CHANNEL_ID}&`,
  SHARE_VOUCHER: `${NEWDOMAIN}loyalty/voucher-app/send`,

  // https://api.agora.ventures/loyalty/vouchers/list?OrgId=10065&ChannelId=1&LoyaltyId={{shared_loyalty}}&Lang=en
}

export const COUNTRY_CODE = 961
