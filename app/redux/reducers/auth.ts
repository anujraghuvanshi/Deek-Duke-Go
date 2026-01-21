import {
  LOGIN,
  SET_PHONE_NUMBER_COUNTRY_CODE,
  TOKEN_SUCCESS,
  REGISTER_USER,
  RESEND_SMS_SUCCESS,
  GET_USER_DETAILS_SUCESS,
  SIGNUP_REQUEST_ID,
  SIGNUP_CONFIRMATION_SUCCESS,
  REGISTER_SUCCESS,
  LOGOUT_USER,
  SET_PHONE_NUMBER_COUNTRY_ERROR,
  SETUP_PUSH_REQUEST,
  SETUP_PUSH_SUCCESS,
  SETUP_PUSH_ERROR,
  STORE_FIREBASE_TOKEN,
  ONLINE_STATUS,
  TOKEN_SCAN
} from "../actionTypes"

const initialState = {
  isLoggedIn: false,
  userProfile: {},
  phoneAndCountryCode: {},
  accessToken: null,
  resendSmsCode: {},
  registerUserData: {},
  userDetails: {},
  signupReqID: null,
  signupData: {},
  isRegister: false,
  otpError: {},
  firebeaseToken: "",
  isConnected: true,
  accessScanToken: null
}

export default function (state = initialState, action) {
  switch (action.type) {
    case GET_USER_DETAILS_SUCESS:
      return {
        ...state,
        userDetails: { ...action.payload },
        userProfile:
          action.payload.data != undefined ? action.payload.data.details : action.payload.details,
        isLoggedIn: true,
      }
    case LOGIN:
      return {
        ...state,
        isLoggedIn: action.payload,
        otpError: {},
      }
    case SET_PHONE_NUMBER_COUNTRY_CODE:
      return {
        ...state,
        phoneAndCountryCode: {
          ...action.payload,
        },
        otpError: {},
      }
    case SET_PHONE_NUMBER_COUNTRY_ERROR:
      return {
        ...state,
        otpError: action.payload,
      }
    case TOKEN_SUCCESS:
      return {
        ...state,
        accessToken: action.payload,
      }
    case TOKEN_SCAN:
      return {
        ...state,
        accessScanToken: action.payload,
      }
    case RESEND_SMS_SUCCESS:
      return { ...state, resendSmsCode: { ...action.payload }, otpError: {} }
    case REGISTER_USER:
      return { ...state, registerUserData: { ...action.payload }, otpError: {} }
    case SIGNUP_REQUEST_ID:
      return {
        ...state,
        signupReqID: action.payload,
        otpError: {},
      }
    case SIGNUP_CONFIRMATION_SUCCESS:
      return { ...state, signupData: { ...action.payload }, otpError: {} }
    case REGISTER_SUCCESS:
      return { ...state, isRegister: action.payload, otpError: {} }
    case LOGOUT_USER:
      return {
        ...state,
        isLoggedIn: false,
        userProfile: {},
        phoneAndCountryCode: {},
        accessToken: null,
        resendSmsCode: {},
        registerUserData: {},
        userDetails: {},
        signupReqID: null,
        signupData: {},
        isRegister: false,
        accessScanToken: null

      }

    case STORE_FIREBASE_TOKEN:
      return {
        ...state,
        firebeaseToken: action.payload,
      }

    case SETUP_PUSH_REQUEST:
      return { ...state }

    case SETUP_PUSH_SUCCESS:
      return { ...state }

    case SETUP_PUSH_ERROR:
      return { ...state }

    case ONLINE_STATUS:
      return {
        ...state,
        isConnected: action.payload,
      }

    default:
      return state
  }
}
