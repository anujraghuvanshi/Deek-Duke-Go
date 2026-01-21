import {
  GET_LOYALITY_INFO_REQUEST,
  GET_LOYALITY_INFO_SUCCESS,
  GET_LOYALITY_INFO_ERROR,
  GET_LOYALITY_DETAILS_REQUEST,
  GET_LOYALITY_DETAILS_SUCCESS,
  GET_LOYALITY_DETAILS_ERROR,
  CONFIRM_SHARED_REQUEST,
  CONFIRM_SHARED_SUCCESS,
  CONFIRM_SHARED_ERROR,
  SEND_AMOUNT_REQUEST,
  SEND_AMOUNT_SUCCESS,
  SEND_AMOUNT_ERROR,
  SEND_VOUCHER_REQUEST,
  SEND_VOUCHER_SUCCESS,
  SEND_VOUCHER_ERROR,
  SCAN_QR_REQUEST,
  SCAN_QR_SUCCESS,
  SCAN_QR_ERROR,
  SPREAD_WORD_REQUEST,
  SPREAD_WORD_SUCCESS,
  SPREAD_WORD_ERROR,
  DINEIN_PAYEMNT_REQUEST,
  DINEIN_PAYEMNT_SUCCESS,
  DINEIN_PAYEMNT_ERROR,
  FB_LOGIN_REQUEST,
  FB_LOGIN_SUCCESS,
  FB_LOGIN_ERROR,
  PROMO_CODE,
  PROMO_CODE_TEXT,
  PROMO_CODE_SUCCESS,
  PROMO_CODE_REQUEST,
  LOYALTY_CORNER_REQUEST,
  LOYALTY_CORNER_SUCCESS,
  LOYALTY_CORNER_ERROR,
  BOOST_STARS_REQUEST,
  BOOST_STARS_SUCCESS,
  BOOST_STARS_ERROR,
  SPIN_WHEEL_REQUEST,
  SPIN_WHEEL_SUCCESS,
  SPIN_WHEEL_ERROR,
  SPIN_WHEEL_WINNER_REQUEST,
  SPIN_WHEEL_WINNER_SUCCESS,
  SPIN_WHEEL_WINNER_ERROR,
  DINE_IN_PAYMENT_REQUEST,
  DINE_IN_PAYMENT_SUCCESS,
  DINE_IN_PAYMENT_ERROR,
  RESET_DINE_IN_ORDER_PLACED,
  SEND_MONEY,
  SEND_MONEY_SUCCESS,
  SEND_MONEY_ERROR,
  VOUCHER_LIST,
  VOUCHER_LIST_SUCCESS,
  VOUCHER_LIST_ERROR,
  SHARE_VOUCHER,
  SHARE_VOUCHER_SUCCESS,
  SHARE_VOUCHER_ERROR,
  CLOSE_SUCCESS_MODAL,
} from "../actionTypes"

const initialState = {
  isLoading: false,
  loyalityInfo: null,
  loyalityDetail: null,
  isVoucherLoading: false,
  isScanLoading: false,
  scanData: null,
  isSpread: false,
  isDineIn: false,
  dineDetails: {},
  isFbLoading: false,
  promoCode: "",
  promoText: "",
  loyaltyCornerDets: null,
  boostStars: null,
  spinWheel: null,
  spinWinnerId: null,
  dineInOrderData: null,
  dineInOrderPlaced: false || undefined,
  moneyRecvData: null,
  isMoneyShared: false,
  voucherList: null,
  sharedVoucherData: null,
  opnSendMnyMdl: false,
  opnShareMdl: false,
  opnSprdWrdMdl: false,
  opnfbCnnctMdl: false,
  opnScanBilMdl: false,
  openPaymentMdl: false,
  opnScanFaildMdl: false,
  isPaymentLoading: false,
  fbData: null,
}

export default function(state = initialState, action) {
  switch (action.type) {
    case GET_LOYALITY_DETAILS_REQUEST:
      return {
        ...state,
        isLoading: true,
      }

    case GET_LOYALITY_DETAILS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        loyalityDetail: action.payload,
      }

    case GET_LOYALITY_DETAILS_ERROR:
      return {
        ...state,
        isLoading: false,
      }

    case GET_LOYALITY_INFO_REQUEST:
      return {
        ...state,
        isLoading: true,
      }
    case GET_LOYALITY_INFO_SUCCESS:
      let info = []
      if (action.payload && action.payload.data && Object.values(action.payload.data).length) {
        info = Object.values(action.payload.data)
      }
      return {
        ...state,
        isLoading: false,
        loyalityInfo: info,
        themes: action.payload.Themes
      }
    case GET_LOYALITY_INFO_ERROR:
      return {
        ...state,
        isLoading: false,
      }

    case CONFIRM_SHARED_REQUEST:
      return {
        ...state,
      }

    case CONFIRM_SHARED_SUCCESS:
      return {
        ...state,
      }

    case CONFIRM_SHARED_ERROR:
      return {
        ...state,
      }

    case SEND_AMOUNT_REQUEST:
      return {
        ...state,
        isVoucherLoading: true,
      }
    case SEND_AMOUNT_SUCCESS:
      return {
        ...state,
        isVoucherLoading: false,
      }
    case SEND_AMOUNT_ERROR:
      return {
        ...state,
        isVoucherLoading: false,
      }

    case SEND_VOUCHER_REQUEST:
      return {
        ...state,
        isVoucherLoading: true,
      }
    case SEND_VOUCHER_SUCCESS:
      return {
        ...state,
        isVoucherLoading: false,
      }
    case SEND_VOUCHER_ERROR:
      return {
        ...state,
        isVoucherLoading: false,
      }

    case SCAN_QR_REQUEST:
      return {
        ...state,
        isScanLoading: true,
      }

    case SCAN_QR_SUCCESS:
      return {
        ...state,
        isScanLoading: false,
        scanData: action.payload,
        // opnScanBilMdl: true,
      }
    case SCAN_QR_ERROR:
      return {
        ...state,
        isScanLoading: false,
        opnScanBilMdl: true,
        scanData: action.payload,
        opnScanFaildMdl: true,
      }

    case SPREAD_WORD_REQUEST: {
      return {
        ...state,
        isSpread: true,
      }
    }
    case SPREAD_WORD_SUCCESS: {
      return {
        ...state,
        isSpread: false,
        opnSprdWrdMdl: true,
        spreadData: action.payload,
      }
    }

    case SPREAD_WORD_ERROR: {
      return {
        ...state,
        isSpread: false,
        opnSprdWrdMdl: true,
        spreadData: action.payload,
      }
    }

    case DINEIN_PAYEMNT_REQUEST: {
      return {
        ...state,
        isDineIn: true,
      }
    }

    case DINEIN_PAYEMNT_SUCCESS: {
      return {
        ...state,
        isDineIn: false,
        dineDetails: action.payload,
      }
    }

    case DINEIN_PAYEMNT_ERROR: {
      return {
        ...state,
        isDineIn: false,
      }
    }

    case FB_LOGIN_REQUEST: {
      return {
        ...state,
        isFbLoading: true,
        // opnfbCnnctMdl: true,
        fbData: action.payload,
      }
    }

    case FB_LOGIN_SUCCESS: {
      return {
        ...state,
        isFbLoading: false,
        opnfbCnnctMdl: true,
        fbData: action.payload,
      }
    }

    case FB_LOGIN_ERROR: {
      return {
        ...state,
        isFbLoading: false,
      }
    }
    case PROMO_CODE: {
      return {
        ...state,
        promoCode: action.payload,
        // isLoading: true
      }
    }
    case PROMO_CODE_TEXT: {
      return {
        ...state,
        promoText: action.payload,
        // isLoading: true
      }
    }
    case PROMO_CODE_SUCCESS: {
      return {
        ...state,
        isLoading: false,
      }
    }
    case PROMO_CODE_REQUEST: {
      return {
        ...state,
        isLoading: true,
      }
    }
    case LOYALTY_CORNER_REQUEST: {
      return {
        ...state,
        isLoading: true,
      }
    }
    case LOYALTY_CORNER_SUCCESS: {
      return {
        ...state,
        loyaltyCornerDets: action.payload,
        isLoading: false,
      }
    }
    case LOYALTY_CORNER_ERROR: {
      return {
        ...state,
        isLoading: false,
      }
    }

    case BOOST_STARS_REQUEST: {
      return {
        ...state,
        isLoading: false,
      }
    }
    case BOOST_STARS_SUCCESS: {
      return {
        ...state,
        boostStars: action.payload,
      }
    }
    case BOOST_STARS_ERROR: {
      return {
        ...state,
        isLoading: false,
      }
    }

    case SPIN_WHEEL_REQUEST: {
      return {
        ...state,
        isLoading: false,
      }
    }
    case SPIN_WHEEL_SUCCESS: {
      return {
        ...state,
        spinWheel: action.payload,
      }
    }
    case SPIN_WHEEL_ERROR: {
      return {
        ...state,
        isLoading: false,
      }
    }
    case SPIN_WHEEL_WINNER_REQUEST: {
      return {
        ...state,
        isLoading: false,
      }
    }
    case SPIN_WHEEL_WINNER_SUCCESS: {
      return {
        ...state,
        spinWinnerId: action.payload,
      }
    }
    case SPIN_WHEEL_WINNER_ERROR: {
      return {
        ...state,
        isLoading: false,
      }
    }

    case DINE_IN_PAYMENT_REQUEST: {
      return {
        ...state,
        isLoading: false,
        isPaymentLoading: true
      }
    }
    case DINE_IN_PAYMENT_SUCCESS: {
      return {
        ...state,
        isPaymentLoading: false,
        dineInOrderPlaced: true,
        dineInOrderData: action.payload,
      }
    }
    case DINE_IN_PAYMENT_ERROR: {
      return {
        ...state,
        isLoading: false,
        dineInOrderPlaced: false,
        openPaymentMdl: true,
        isPaymentLoading: false,
        dineInOrderData: action.payload,
      }
    }
    case RESET_DINE_IN_ORDER_PLACED: {
      return {
        ...state,
        dineInOrderPlaced: false,
      }
    }

    case SEND_MONEY: {
      return {
        ...state,
        isMoneyShared: false,
        isLoading: true,
      }
    }
    case SEND_MONEY_SUCCESS: {
      return {
        ...state,
        isMoneyShared: true,
        opnSendMnyMdl: true,
        moneyRecvData: action.payload,
        isLoading: false,
      }
    }
    case SEND_MONEY_ERROR: {
      return {
        ...state,
        isMoneyShared: false,
        opnSendMnyMdl: true,
        isLoading: false,
        moneyRecvData: action.payload,
      }
    }

    case VOUCHER_LIST: {
      return {
        ...state,
        isVoucherLoading: true,
      }
    }
    case VOUCHER_LIST_SUCCESS: {
      return {
        ...state,
        isVoucherLoading: false,
        voucherList: action.payload,
      }
    }
    case VOUCHER_LIST_ERROR: {
      return {
        ...state,
        isVoucherLoading: false,
      }
    }

    case SHARE_VOUCHER: {
      return {
        ...state,
        isLoading: true,
      }
    }
    case SHARE_VOUCHER_SUCCESS: {
      return {
        ...state,
        opnShareMdl: true,
        sharedVoucherData: action.payload,
        isLoading: false,
      }
    }
    case SHARE_VOUCHER_ERROR: {
      return {
        ...state,
        opnShareMdl: true,
        isLoading: false,
        sharedVoucherData: action.payload,
      }
    }

    case CLOSE_SUCCESS_MODAL: {
      return {
        ...state,
        opnSendMnyMdl: false,
        opnShareMdl: false,
        opnSprdWrdMdl: false,
        opnfbCnnctMdl: false,
        opnScanBilMdl: false,
        opnScanFaildMdl: false,
        openPaymentMdl: false
      }
    }

    default:
      return state
  }
}
