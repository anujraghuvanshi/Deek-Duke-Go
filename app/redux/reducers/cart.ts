import {
  ADD_ITEM_TO_CART,
  GET_CART_ITEM_FROM_ASYNCE,
  GET_CART_COUNT_FROM_ASYNC,
  DELETE_ITEM_FROM_CART_ASYNC,
  EMPTY_CART,
  INCREASE_ITEM_TO_CART,
  ORDER_DETAILS,
  LOGOUT_USER,
  ADD_FAVOURITE_ITEM_TO_CART,
  ITEM_CUSTOMIZATION,
  UPDATED_CART,
} from "../actionTypes"
import { setCartItems, setCartCount, setCartSubtotal } from "../../components/utils/CartSetter"
const initialState = {
  cartItems: [],
  cartCount: 0,
  subTotal: 0,
  orderDetails: {},
}

export default function (state = initialState, action) {
  switch (action.type) {
    case EMPTY_CART:
      setCartItems([])
      setCartCount(0)
      return {
        ...state,
        cartCount: 0,
        cartItems: [],
      }
    case ADD_ITEM_TO_CART:
      setCartItems([...state.cartItems, action.payload])
      setCartCount(cartAmount([...state.cartItems, action.payload]))
      console.log("SET CART ITEM", setCartItems([...state.cartItems, action.payload]))
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
        cartCount: cartAmount([...state.cartItems, action.payload]),
      }

    case GET_CART_ITEM_FROM_ASYNCE:
      /*Loading cart item from asyn setting to store*/
      // console.log("action.payload", action.payload)

      return {
        ...state,
        subTotal: subTotalCounter(JSON.parse(action.payload)),
        cartItems: JSON.parse(action.payload),
      }
    case GET_CART_COUNT_FROM_ASYNC:
      return {
        ...state,
        cartCount: action.payload,
      }
    case DELETE_ITEM_FROM_CART_ASYNC:
      let tempArr = [...state.cartItems]
      tempArr.splice(action.payload, 1)

      setCartItems(tempArr)
      setCartCount(cartAmount(tempArr))
      return {
        ...state,
        cartItems: tempArr,
        cartCount: cartAmount(tempArr),
      }
    case INCREASE_ITEM_TO_CART: //run on item count change +,-
      let quantityArr = [...state.cartItems]
      quantityArr[action.payload.payload.itemID].qty = action.payload.payload.itemValue

      setCartItems(quantityArr)
      setCartCount(cartAmount(quantityArr))

      return {
        ...state,
        cartItems: quantityArr,
        cartCount: cartAmount(quantityArr),
      }
    case ORDER_DETAILS:
      return {
        ...state,
        orderDetails: { ...state.orderDetails, ...action.payload },
      }

    case ADD_FAVOURITE_ITEM_TO_CART:
      setCartItems([...state.cartItems, action.payload])
      setCartCount(cartAmount([...state.cartItems, action.payload]))
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
        cartCount: cartAmount([...state.cartItems, action.payload]),
      }

    case ITEM_CUSTOMIZATION:
      let customArr = [...state.cartItems]
      customArr[action.payload.index] = action.payload.data
      setCartItems(customArr)
      return {
        ...state,
        cartItems: customArr,
      }

    case UPDATED_CART:
      setCartItems(action.payload)
      setCartCount(cartAmount(action.payload))
      return {
        ...state,
        cartItems: action.payload,
        cartCount: cartAmount(action.payload),
      }

    case LOGOUT_USER:
      return {
        ...state,
        cartItems: [],
        cartCount: 0,
        subTotal: 0,
        orderDetails: {},
      }
    default:
      return state
  }
}

function subTotalCounter(cartItem: any[]) {
  let tmpTotal = 0
  cartItem.map((item, index) => {
    tmpTotal += item.item && item.item.Price * item.qty
  })
  return tmpTotal
}

function isExist(items: any, targetId) {
  let exist = false
  items.map((val, index) => {
    if (val.item.ID == targetId) {
      exist = true
    }
  })
  return exist
}

function cartItemSetter(items: any, newItem: any) {
  const tmpItems = []
  if (!isExist(items, newItem.item.ID)) {
    tmpItems.push(...items, newItem)
  } else {
    //remove  previously added item.
    const filteredItems = items.filter(item => {
      return item.item.ID != newItem.item.ID
    })
    tmpItems.push(...filteredItems, newItem)
    //add again with updates
  }
  return tmpItems
}

const cartAmount = cartItems => {
  let amount = cartItems.reduce((acc, item) => {
    acc = acc + item.qty
    return acc
  }, 0)

  return amount
}
