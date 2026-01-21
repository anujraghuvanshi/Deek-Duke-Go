import { GET_NOTIFICATIONS, GET_NOTIFICATIONS_SUCCESS,GET_NOTIFICATIONS_ERROR } from "../actionTypes"

const initialState = {
  allNotifications: [],
  notificationLoader:false
}

export default function(state = initialState, action) {
  switch (action.type) {
    case GET_NOTIFICATIONS:
      return {
        ...state,
        notificationLoader:true
      }

    case GET_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        allNotifications: [...action.payload],
        notificationLoader:false

      }
      case GET_NOTIFICATIONS_ERROR:
      return {
        ...state,
        notificationLoader:false
      }
    default:
      return state
  }
}