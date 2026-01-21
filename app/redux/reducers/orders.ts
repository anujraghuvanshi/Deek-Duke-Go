import {
  ORDERS_LOADED,
  ORDER_SUCCESSFULY_PLACED,
  ORDER_PLACE_FAILED,
  RESET_ORDER_PLACE,
  Cancel_Order_Request,
  Cancel_Order_Success,
  Cancel_Order_Error,
  TimeOut,
  SEND_ORDER,
  LOAD_ORDERS,
  ORDERS_LOADED_ERROR,
} from "../actionTypes"

const initialState = {
  allOrders: [],
  newOrderDetails: {},
  orderPlaced: false || undefined,
  intervalValue: 0,
  isOrderLoading: false,
  isLoading: false,
}

export default function(state = initialState, action) {
  switch (action.type) {
    case LOAD_ORDERS:
      return {
        ...state,
        isLoading: true,
      }

    case ORDERS_LOADED:
      return {
        ...state,
        allOrders: [...action.payload],
        isLoading: false,
      }

    case ORDERS_LOADED_ERROR:
      return {
        ...state,
        isLoading: false,
      }
    case SEND_ORDER: {
      return {
        ...state,
        isOrderLoading: true,
      }
    }
    case ORDER_SUCCESSFULY_PLACED:
      return {
        ...state,
        orderPlaced: true,
        newOrderDetails: action.payload,
        isOrderLoading: false,
      }
    case ORDER_PLACE_FAILED:
      return {
        ...state,
        orderPlaced: false,
        isOrderLoading: false,
      }
    case RESET_ORDER_PLACE:
      return {
        ...state,
        orderPlaced: false,
      }

    case Cancel_Order_Request:
      return {
        ...state,
      }
    case Cancel_Order_Success:
      return {
        ...state,
      }
    case Cancel_Order_Error:
      return {
        ...state,
      }
    case TimeOut:
      // console.log("Action....payload...", action.payload)
      return {
        ...state,
        intervalValue: action.payload,
      }
    default:
      return state
  }
}
