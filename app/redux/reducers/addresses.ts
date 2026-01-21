import {
  GET_ADDRESS_SUCCESS,
  ADD_ADDRESS_SUCCESS,
  GET_ADDRESS_TYPE_SUCCESS,
  GET_CITIES_PROVINCES_SUCCESS,
  GET_ADDRESS,
  GET_ADDRESS_ERROR,
  ADD_ADDRESS,
  ADD_ADDRESS_ERROR,
  EDIT_ADDRESS,
  EDIT_ADDRESS_SUCCESS,
  EDIT_ADDRESS_ERROR,
  DELETE_ADDRESS_REQUEST,
  DELETE_ADDRESS_SUCCESS,
  DELETE_ADDRESS_ERROR,
} from "../actionTypes"

const initialState = {
  address: [],
  newAddress: {},
  addressType: [],
  cityProvinces: [],
  addressLoading: false,
  isAddressLoad: false,
}

export default function(state = initialState, action) {
  switch (action.type) {
    case GET_ADDRESS:
      return {
        ...state,
        addressLoading: true,
      }
    case GET_ADDRESS_SUCCESS:
      return {
        ...state,
        address: action.payload,
        addressLoading: false,
      }
    case GET_ADDRESS_ERROR:
      return {
        ...state,
        addressLoading: false,
      }
    case ADD_ADDRESS:
      return {
        ...state,
        isAddressLoad: true,
      }
    case ADD_ADDRESS_SUCCESS:
      return {
        ...state,
        newAddress: { ...action.payload },
        isAddressLoad: false,
      }
    case ADD_ADDRESS_ERROR:
      return {
        ...state,
        isAddressLoad: false,
      }

    case EDIT_ADDRESS:
      return {
        ...state,
        isAddressLoad: true,
      }

    case EDIT_ADDRESS_SUCCESS:
      return {
        ...state,
        isAddressLoad: false,
      }

    case EDIT_ADDRESS_ERROR:
      return {
        ...state,
        isAddressLoad: false,
      }

    case GET_ADDRESS_TYPE_SUCCESS:
      return { ...state, addressType: [...action.payload] }
    case GET_CITIES_PROVINCES_SUCCESS:
      return { ...state, cityProvinces: [...action.payload] }

    case DELETE_ADDRESS_REQUEST:
      return { ...state, addressLoading: true }
    case DELETE_ADDRESS_SUCCESS:
      return { ...state, addressLoading: false }
    case DELETE_ADDRESS_ERROR:
      return { ...state, addressLoading: false }

    default:
      return state
  }
}
