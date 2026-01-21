import FormData from "form-data"
import { TOKEN1, TOKEN, ORGANIZATION_ID, CHANNEL_ID, LOYALTY_ID } from "./ApiList"
import { getToken } from "../components/utils/CartSetter"
import { Type } from "Any/Type"
import { includes } from "ramda"

const targetItemPairs = [
  "ItemPlu",
  "ItemName",
  "ItemType",
  "OrderItemId",
  "Quantity",
  "UnitPrice",
  "GrossPrice",
  "ParentPLU",
  "OpenName",
  // "PromotionId",
  // "ItemPlu",
  // "PromotionAccessType",
  // "reason",
  // "DiscountValue",
  // "DiscountType",
  // // "CouponId",
  // "OrderItemId"
]
const promotionPair = [
  "PromotionId",
  "PromotionAccessType",
  "reason",
  "OrderItemId",
  "ItemPlu",
  "DiscountValue",
  "DiscountType",
]

/**
 * @description this function will make the form data request , also adding necessry params like org_id, channel_id etc
 * token is overridable here
 * @param args
 */
export const dataAppender = async (args: any) => {
  var formdata = new FormData()
  let genToken = await getToken()
  let tokens = genToken.replace(/"/g, "")
  console.log("args====== ======= =======", args)

  var found = args.filter(function(item) {
    if (item.token) {
      return item.token
    }
    return false
  })
  // let token = found[0] && found[0].token ? found[0].token : tokens
  let token = found[0] && found[0].token ? found[0].token : tokens
  // console.log("found",found[0].token,"apend token",token);

  if (found.length < 1) {
    formdata.append("token", token)
  }
  formdata.append("organization_id", ORGANIZATION_ID)
  formdata.append("channel_id", CHANNEL_ID)
  args.map((val, index) => {
    formdata.append(Object.keys(val)[0], Object.values(val)[0])
  })
  return {
    method: "POST",
    body: formdata,
    redirect: "follow",
  }
  //formdata
}

export const dataAppender1 = async (args: any) => {
  var formdata = new FormData()
  // let genToken = await getToken()
  // let tokens = genToken.replace(/"/g, "")
  // console.log("args====== ======= =======", args)

  // var found = args.filter(function(item) {
  //   if (item.token) {
  //     return item.token
  //   }
  //   return false
  // })
  // let token = found[0] && found[0].token ? found[0].token : tokens

  // if (found.length < 1) {
  //   formdata.append("token", token)
  // }
  formdata.append("organization_id", ORGANIZATION_ID)
  formdata.append("channel_id", CHANNEL_ID)
  args.map((val, index) => {
    formdata.append(Object.keys(val)[0], Object.values(val)[0])
  })
  return {
    method: "POST",
    body: formdata,
    redirect: "follow",
  }
}

export const orderItemsAppender = async (
  formdata: FormData,
  args: any,
  startKey = "Items",
  targetPairs = targetItemPairs,
  // promo :any
  // Promotions = "Promotions",
  // promotionPairs = promotionPair
  // Promotions = {},
  // keyValue: ''
) => {
  console.log("++++++++ +++++++++ =+++++", args)
  console.log(
    "TARGET PAIRS ==== ======= ====== ====== ====",
    targetPairs,
    "FORM DATA/////",
    formdata,
  )
  let items = []
  args.map((val, key) => {
    targetPairs.map((item, index) => {
      formdata.append(`${startKey}[${key}][${item}]`, getVal(item, val))
    })
    // for(){

    // }
    // promotionPairs.map((i,k)=>{
    //   formdata.append(`${Promotions}[${key}][${i}]`, getVal(i, val))
    // })
  })

  return formdata
}

const getVal = (key: string, data: any) => {
  console.log("GET VALUE DATA+++++++++++++++++", data, key)
  switch (key) {
    case "ItemPlu":
      return data.PLU !== undefined ? data.PLU : data.item.PLU || 0
    // data !== undefined && data.map(e => e.PLU) ? data.map(e => e.PLU) : data.item.PLU
    case "ItemName":
      return data.item.ItemName
    case "ItemType":
      return data.item.ItemType || 1
    case "OrderItemId":
      return data.item.ID
    case "Quantity":
      return data.qty
    case "UnitPrice":
      return data.item.Price
    case "GrossPrice":
      return data.item.Price * data.qty
    case "ParentPLU":
      return data.item.ParentPLU
    case "Settlement":
      return data.Settlement
    case "Currency":
      return data.Currency
    case "Category":
      return data.Category
    case "PaymentTypeId":
      return data.PaymentTypeId
    case "SaveCard":
      return data.SaveCard || "0"
    case "CardToken":
      return data.CardToken || ""
    case "ConfirmationCode":
      return data.ConfirmationCode || ""
    case "OpenName":
      return data.item.OpenName || 0
    case "PromotionId":
      return data.PromoId
    // data !== undefined && data.map(e => e.PromoId) ? data.map(e => e.PromoId) : ''
    case "PromotionAccessType":
      return "Manager"
    case "reason":
      return data.Reason
    // data !== undefined && data.map(e => e.Reason) ? data.map(e => e.Reason) : ''
    case "DiscountValue":
      return data.DiscountValue
    // data !== undefined && data.map(e => e.DiscountValue)
    case "DiscountType":
      return data.DiscountType
    // data !== undefined && data.map(e => e.DiscountType) ? data.map(e => e.DiscountType) : ''
    // case "OrderItemId":
    //   return data.PLU
    case "CouponId":
      return data.CouponId
    default:
      return "NONE"
  }
}
