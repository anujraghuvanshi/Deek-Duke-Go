import {
  GET_TOKEN,
  GET_MENU_ITEMS,
  ADD_TO_FAV,
  LOAD_CATEGORIES,
  LOAD_MENU_ITEMS_BY_CATEGORY,
  SET_ITEM_TO_CUSTOMIZE,
  ADD_ITEM_TO_CART,
  SET_LOADED_MENU_ITEMS,
  FETCH_CATEGORIES,
  FETCH_MENU_ITEMS,
  LOGIN,
  SET_PHONE_NUMBER_COUNTRY_CODE,
  SIGNUP_CONFIRMATION,
  LOAD_ORDERS,
  GET_NOTIFICATIONS,
  RESEND_SMS,
  REGISTER_USER,
  ADD_ADDRESS,
  EDIT_ADDRESS,
  DELETE_ADDRESS,
  RESET_ORDER_PLACE,
  GET_ADDRESS,
  GET_ADDRESS_TYPE,
  GET_CITIES_PROVINCES,
  GET_BRANCHES,
  SET_ITEM_FAV,
  GET_ITEM_FAV,
  CONTACT_US,
  LOAD_FCM,
  GET_USER_DETAILS,
  SEND_ORDER,
  CANCEL_ORDER,
  GET_CONTACT_US,
  SETTING_HOME_SCREEN,
  GET_USER_DETAILS_SUCESS,
  LOGOUT_USER,
  IS_REDIRETED_BEFORE,
  GET_CUSTOMER_DETAIL,
  EDIT_CUSTOMER_DETAIL,
  LOAD_FAV_FROM_ASYNC,
  GET_CART_ITEM_FROM_ASYNCE,
  GET_CART_COUNT_FROM_ASYNC,
  GET_FAV_ITEMS_DETAIL,
  GET_HOME_SCREEN_DATA,
  DELETE_ITEM_FROM_CART_ASYNC,
  EMPTY_CART,
  GET_DELIVERY_DATA,
  DINEIN_SCAN,
  GET_DINEIN_SCAN,
  DE_FAV_ITEM,
  INCREASE_ITEM_TO_CART,
  ORDER_DETAILS,
  FAV_ITEM_CLEAR,
  GET_DELIVERY_DATA_STEPS,
  SET_SELECTED_TAB_INDEX,
  OTP_SUCCESS,
  Cancel_Order_Request,
  TimeOut,
  DELETE_ADDRESS_REQUEST,
  ADD_FAVOURITE_ITEM_TO_CART,
  ITEM_CUSTOMIZATION,
  SPECIAL_INSTRUCTION,
  SELECTED_INSTRUCTION,
  UPDATED_CART,
  SETUP_PUSH_REQUEST,
  STORE_FIREBASE_TOKEN,
  ONLINE_STATUS,
  DELETE_CARD_REQUEST,
  GET_LOYALITY_INFO_REQUEST,
  GET_LOYALITY_DETAILS_REQUEST,
  SEND_AMOUNT_REQUEST,
  SEND_VOUCHER_REQUEST,
  CONFIRM_SHARED_REQUEST,
  SCAN_QR_REQUEST,
  DINEIN_PAYEMNT_REQUEST,
  SPREAD_WORD_REQUEST,
  FB_LOGIN_REQUEST,
  PROMO_CODE,
  TOTAL_AMOUNT,
  PROMO_CODE_TEXT,
  TOKEN_SCAN,
  LOYALTY_CORNER_REQUEST,
  BOOST_STARS_REQUEST,
  SPIN_WHEEL_REQUEST,
  SPIN_WHEEL_WINNER_REQUEST,
  DINE_IN_PAYMENT_REQUEST,
  RESET_DINE_IN_ORDER_PLACED,
  SEND_MONEY,
  VOUCHER_LIST,
  SHARE_VOUCHER,
  CLOSE_SUCCESS_MODAL,
} from "./actionTypes"

export const getMenuItems = () => ({
  type: GET_MENU_ITEMS,
})
export const addToFav = (itemToFav: any) => ({
  type: ADD_TO_FAV,
  payload: itemToFav,
})

export const loadCategories = (items: any) => ({
  type: LOAD_CATEGORIES,
  payload: items,
})

export const loadMenuItemsByCategory = (items: any) => ({
  type: LOAD_MENU_ITEMS_BY_CATEGORY,
  payload: items,
})

export const setItemToCustomize = (item: any, qty: any) => ({
  type: SET_ITEM_TO_CUSTOMIZE,
  payload: item,
  qty,
})

export const setLoadedMenuItems = (items: any) => ({
  type: SET_LOADED_MENU_ITEMS,
  payload: items,
})

export const addItemToCart = (item: any) => ({
  type: ADD_ITEM_TO_CART,
  payload: item,
})

export const addFavItemToCart = (item: any) => ({
  type: ADD_FAVOURITE_ITEM_TO_CART,
  payload: item,
})

export const fetchCategories = () => ({
  type: FETCH_CATEGORIES,
})

export const fetchMenuItems = () => ({
  type: FETCH_MENU_ITEMS,
})

/*to login and logout user from app state*/
export const isLoggedIn = (flag: boolean) => ({
  type: LOGIN,
  payload: flag,
})

export const setPhoneNumberCountryCode = (details: any = {}) => ({
  type: SET_PHONE_NUMBER_COUNTRY_CODE,
  payload: details,
})

export const signupConfirmation = (details: any = {}) => ({
  type: SIGNUP_CONFIRMATION,
  payload: details,
})
export const registerUser = (details: any = {}) => ({
  type: REGISTER_USER,
  payload: details,
})
export const resendSms = (details: any = {}) => ({
  type: RESEND_SMS,
  payload: details,
})
export const loadOrders = (details: any = {}) => ({
  type: LOAD_ORDERS,
})
export const getNotifications = () => ({
  type: GET_NOTIFICATIONS,
})
export const addAddress = (details: any = {}) => ({
  type: ADD_ADDRESS,
  payload: details,
})
export const editAddress = (details: any = {}) => ({
  type: EDIT_ADDRESS,
  payload: details,
})
export const deleteAddress = (details: any = {}) => ({
  type: DELETE_ADDRESS,
})
export const getAddress = () => ({
  type: GET_ADDRESS,
})
export const getAddressType = () => ({
  type: GET_ADDRESS_TYPE,
})
export const getCitiesProvinces = () => ({
  type: GET_CITIES_PROVINCES,
})
export const getBranches = (details: any = {}) => ({
  type: GET_BRANCHES,
  payload: details,
})

export const setItemFav = (details: any = {}) => ({
  type: SET_ITEM_FAV,
  payload: details,
})

export const getItemFav = () => ({
  type: GET_ITEM_FAV,
})
export const getFcm = () => ({
  type: LOAD_FCM,
})

export const contactUs = (details: any = {}) => ({
  type: CONTACT_US,
  payload: details,
})

export const getUserDetails = () => ({
  type: GET_USER_DETAILS,
})
export const sendOrder = (details: any = {}) => ({
  type: SEND_ORDER,
  payload: details,
})
export const cancelOrder = (details: any = {}) => ({
  type: CANCEL_ORDER,
  payload: details,
})
export const getContactUs = () => ({
  type: GET_CONTACT_US,
})
export const settingHomescreen = () => ({
  type: SETTING_HOME_SCREEN,
})
export const setUserData = (detail: any = {}) => ({
  type: GET_USER_DETAILS_SUCESS,
  payload: detail,
})
export const logoutUser = () => ({
  type: LOGOUT_USER,
})
export const isRedirected = () => ({
  type: IS_REDIRETED_BEFORE,
})
export const getCustomerDetail = () => ({
  type: GET_CUSTOMER_DETAIL,
})
export const editCustomerDetail = (details: any = {}) => ({
  type: EDIT_CUSTOMER_DETAIL,
  payload: details,
})

export const loadFavFromAsync = (favItems: any = {}) => ({
  type: LOAD_FAV_FROM_ASYNC,
  payload: favItems,
})
export const loadFavItemDetailAsync = (favItems: any = {}) => ({
  type: GET_FAV_ITEMS_DETAIL,
  payload: favItems,
})

export const loadCartItemsFromAsync = (cartItems: any = {}) => ({
  type: GET_CART_ITEM_FROM_ASYNCE,
  payload: cartItems,
})
export const loadCartCountFromAsync = (cartCount: number) => ({
  type: GET_CART_COUNT_FROM_ASYNC,
  payload: cartCount,
})
export const getHomeScreenData = () => ({
  type: GET_HOME_SCREEN_DATA,
})

export const deleteItemFromCart = (itemId: any) => ({
  type: DELETE_ITEM_FROM_CART_ASYNC,
  payload: itemId,
})

export const emptyCart = () => ({
  type: EMPTY_CART,
})

export const getdeliveryData = () => ({
  type: GET_DELIVERY_DATA,
})
export const dineItScan = (details: any) => ({
  type: DINEIN_SCAN,
  payload: details,
})
export const getdineinScanData = () => ({
  type: GET_DINEIN_SCAN,
})

export const deFavItem = (itemId: any) => ({
  type: DE_FAV_ITEM,
  payload: itemId,
})

export const increaseItemsToCart = (items: any) => ({
  type: INCREASE_ITEM_TO_CART,
  payload: items,
})
export const getToken = (items: any) => ({
  type: GET_TOKEN,
})
export const tokenScan = (items: any) => ({
  type: TOKEN_SCAN,
  payload: items,
})
export const orderDetails = (items: any) => ({
  type: ORDER_DETAILS,
  payload: items,
})

export const toggleAddToItem = (addOn: any) => ({
  type: ORDER_DETAILS,
  payload: addOn,
})
export const resetOrderPlace = () => ({
  type: RESET_ORDER_PLACE,
})
export const resetFav = () => ({
  type: FAV_ITEM_CLEAR,
})
export const deleveryScreenDataSteps = () => ({
  type: GET_DELIVERY_DATA_STEPS,
})

export const setSelectedTab = (tabIndex: number) => ({
  type: SET_SELECTED_TAB_INDEX,
  payload: tabIndex,
})
export const otpStatus = (data: boolean) => ({
  type: OTP_SUCCESS,
  payload: data,
})

export const CancelOrder = (data: any) => ({
  type: Cancel_Order_Request,
  payload: data,
})
export const PromoCode = (data: any) => ({
  type: PROMO_CODE,
  payload: data,
})
export const PromoText = (data: any) => ({
  type: PROMO_CODE_TEXT,
  payload: data,
})
export const TotalAmount = (data: any) => ({
  type: TOTAL_AMOUNT,
  payload: data,
})

export const timeInterval = (data: any) => ({
  type: TimeOut,
  payload: data,
})

// ----- DELETE ADDRESS ------
export const deleteSelctedAddress = (data: any) => ({
  type: DELETE_ADDRESS_REQUEST,
  payload: data,
})

// ------ CUSTOMIZE ITEM----------

export const customItem = (data: any, index: number) => ({
  type: ITEM_CUSTOMIZATION,
  payload: { data, index },
})

// ------ SPECIAL INSTRUCTION----------

export const setSpecialInstruction = (data: string) => ({
  type: SPECIAL_INSTRUCTION,
  payload: data,
})

// ------ INSTRUCTION----------

export const setSelectedInstruction = (data: any) => ({
  type: SELECTED_INSTRUCTION,
  payload: data,
})

// ------ UPDATED CART----------

export const updateCart = (data: any) => ({
  type: UPDATED_CART,
  payload: data,
})

// ------ SET PUSH----------

export const setPushNotification = () => ({
  type: SETUP_PUSH_REQUEST,
  // payload: data,
})

// ------ SET FIREBASE TOKEN----------

export const setFirebaseToken = (data: any) => ({
  type: STORE_FIREBASE_TOKEN,
  payload: data,
})

// ------ ONLINE STATUS----------

export const onlineStatus = (data: any) => ({
  type: ONLINE_STATUS,
  payload: data,
})

// ----- DELETE SAVED CARD -----

export const deleteCard = (data: any) => ({
  type: DELETE_CARD_REQUEST,
  payload: data,
})

// ------ GET LOYALITY DETAIL ---------

export const LoyalityDetail = () => ({
  type: GET_LOYALITY_DETAILS_REQUEST,
})

// ------ GET LOYALITY INFO ---------

export const LoyalityInfo = () => ({
  type: GET_LOYALITY_INFO_REQUEST,
})

// ------ SEND AMOUNT  -----------

export const sendAmount = (data: any) => ({
  type: SEND_AMOUNT_REQUEST,
  payload: data,
})

// ------ SEND VOUCHER  -----------

export const sendVoucher = (data: any) => ({
  type: SEND_VOUCHER_REQUEST,
  payload: data,
})

// ------- CONFIRM SHARED ------

export const confirmShared = (data: any) => ({
  type: CONFIRM_SHARED_REQUEST,
  payload: data,
})

// ---- SCAN QR -------

export const scanBillQR = (data: any) => ({
  type: SCAN_QR_REQUEST,
  payload: data,
})

// ---- DINEIN PAYMENt -------

export const dineInPayment = (data: any) => ({
  type: DINEIN_PAYEMNT_REQUEST,
  payload: data,
})

// ----- SPREAD WORD ---------

export const spreadWord = (data: any) => ({
  type: SPREAD_WORD_REQUEST,
  payload: data,
})

// ------ FB LOGIN --------

export const fbLogin = (data: any) => ({
  type: FB_LOGIN_REQUEST,
  payload: data,
})
// ------ LOYALTY CORNER ------
export const loyaltyCorner = (data: any) => ({
  type: LOYALTY_CORNER_REQUEST,
  payload: data,
})

// ------ BOOST STARS ------
export const boostStars = (data: any) => ({
  type: BOOST_STARS_REQUEST,
  payload: data,
})

// ------ SPIN_WHEEL ------
export const spinWheel = (data: any) => ({
  type: SPIN_WHEEL_REQUEST,
  payload: data,
})

// ------ SPIN_WHEEL_WINNER ------
export const spinWheelWinner = (data: any) => ({
  type: SPIN_WHEEL_WINNER_REQUEST,
  payload: data,
})

// ------ DINE_IN-PAYMENT ------
export const dineInPyment = (data: any) => ({
  type: DINE_IN_PAYMENT_REQUEST,
  payload: data,
})

// ------ RESET DINE IN ORDER ------
export const resetDineInOrderPlace = (data: any) => ({
  type: RESET_DINE_IN_ORDER_PLACED,
  payload: data,
})

// ------ SEND_MONEY ------
export const sendMoney = (data: any) => ({
  type: SEND_MONEY,
  payload: data,
})

// ------ GET_VOUCHER_LIST ------
export const voucherList = (data: any) => ({
  type: VOUCHER_LIST,
  payload: data,
})

// ------ SHARE_VOUCHER ------
export const shareVoucher = (data: any) => ({
  type: SHARE_VOUCHER,
  payload: data,
})
// ------ SHARE_VOUCHER ------
export const closeSuccesModal = (data: any) => ({
  type: CLOSE_SUCCESS_MODAL,
  payload: data,
})
