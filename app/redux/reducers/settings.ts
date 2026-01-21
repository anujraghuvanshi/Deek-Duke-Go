import {
  GET_HOME_SCREEN_DATA_SUCCESS,
  GET_DELIVERY_DATA_SUCCESS,
  GET_DELIVERY_DATA_STEPS_SUCCESS,
  SET_SELECTED_TAB_INDEX,
  GET_DELIVERY_DATA_STEPS,
  GET_DELIVERY_DATA_STEPS_ERROR,
  SPECIAL_INSTRUCTION,
  SELECTED_INSTRUCTION,
  DELETE_CARD_REQUEST,
  DELETE_CARD_SUCCESS,
  DELETE_CARD_ERROR,
  GET_HOME_SCREEN_DATA,
  GET_HOME_SCREEN_DATA_ERROR,
} from "../actionTypes"

const initialState = {
  homeScreenData: [],
  deliveryScreenData: [],
  deliveryScreenDataSteps: [],
  Banners: [],
  ExtraCharge: {},
  MinimumOrderAmount: 0,
  SideMenu: [],
  Currency: "LBP",
  selectedTabIndex: 0,
  paymentMethods: [],
  minimumOnlinePayment: "0",
  cancelInterval: "0",
  addressTypes: [],
  userAddresses: [],
  cities: [],
  isFetchingdata: false,
  specialInstruction: "",
  selectedInstruction: [],
  DisabledItems: [],
  ForceUpdate: false,
  isLoading: false,
}

export default function(state = initialState, action) {
  switch (action.type) {
    case SET_SELECTED_TAB_INDEX:
      return {
        ...state,
        selectedTabIndex: action.payload,
      }

    case GET_DELIVERY_DATA_STEPS:
      return {
        ...state,
        isFetchingdata: true,
      }

    case GET_DELIVERY_DATA_STEPS_SUCCESS:
      return {
        ...state,
        deliveryScreenDataSteps: action.payload.data.SpecialInstructions,
        paymentMethods: action.payload.data.PaymentMethods,
        minimumOnlinePayment: action.payload.data.MinimumOnlinePayment,
        cancelInterval: action.payload.data.CancelInterval,
        addressTypes: action.payload.data.AddressTypes,
        userAddresses: action.payload.data.Addresses,
        cities: action.payload.data.Geo,
        GatewayToken: action.payload.data.GatewayToken,
        DisabledItems: action.payload.data.DisabledItems,
        isFetchingdata: false,
      }
    case GET_DELIVERY_DATA_STEPS_ERROR:
      return {
        ...state,
        isFetchingdata: false,
      }

    case GET_HOME_SCREEN_DATA:
      return {
        ...state,
        isLoading: true,
      }

    case GET_HOME_SCREEN_DATA_SUCCESS:
      return {
        ...state,
        Banners: action.payload.data.HomeSlider,
        ExtraCharge: action.payload.data.ExtraCharge,
        MinimumOrderAmount: action.payload.data.MinimumOrderAmount,
        SideMenu: action.payload.data.SideMenu,
        Currency: action.payload.data.Currency,
        ForceUpdate: action.payload.data.ForceUpdate,
        isLoading: false,
      }
    case GET_HOME_SCREEN_DATA_ERROR:
      return {
        ...state,
        isLoading: false,
      }
    case GET_DELIVERY_DATA_SUCCESS:
      return {
        ...state,
        deliveryScreenData: [...action.payload],
      }
    case SPECIAL_INSTRUCTION:
      return {
        ...state,
        specialInstruction: action.payload,
      }
    case SELECTED_INSTRUCTION:
      return {
        ...state,
        selectedInstruction: action.payload,
      }
    case DELETE_CARD_REQUEST:
      return {
        ...state,
      }
    case DELETE_CARD_SUCCESS:
      return {
        ...state,
        GatewayToken: action.payload.credit_cards,
      }
    case DELETE_CARD_ERROR:
      return {
        ...state,
      }
    default:
      return state
  }
}
