import React, { Component } from "react"
import { Text } from "react-native"
import formatMoney from "../../utils/moneyFormat"
interface Props {
  price?: number
  style?: any
  showPlus?: boolean
}

export default class PriceFormat extends Component<Props> {
  render() {
    const { price, style, showPlus } = this.props
    // console.log("PRICE", price)
    return (
      <Text style={style}>
        {showPlus && "+"}
        {formatMoney(price)} LBP
      </Text>
    )
  }
}
