import React, { Component } from "react"
import { Text, View, Image, TouchableOpacity } from "react-native"
import RadioForm, {
  RadioButtonInput,
  RadioButton,
  RadioButtonLabel,
} from "react-native-simple-radio-button"
import { color } from "../../theme"
import getIcon from "../utils/getIcon"
import PriceFormat from "../text/PriceFormat"

interface Props {
  onPress?: (selectedItem: any, itemIndex: number, qty: number) => void
  selectedIndex?: any[]
  selectedQunatity?: number
  buttonsArray?: any[]
  isSimple?: boolean
  showXInstead?: boolean
}
class ACheckBox extends Component<Props> {
  constructor(props) {
    super(props)
    this.state = {
      selectedIndex: [-1],
    }
  }

  isExist = itemId => {
    let exist = false
    //@ts-ignore
    const { selectedIndex } = this.props
    selectedIndex.filter(itemDetails => {
      if (itemDetails.item.RowId == itemId) {
        exist = itemDetails.item.RowId == itemId
      }
    })
    return exist
  }

  render() {
    const {
      onPress,
      selectedIndex,
      selectedQunatity,
      buttonsArray,
      isSimple,
      showXInstead,
      valueItem,
    } = this.props

    return (
      <View>
        <RadioForm animation={true}>
          {/* To create radio buttons, loop through your array of options */}

          {


            buttonsArray.map((obj, i) => {
              console.log("BUTTONS ARRAY ", buttonsArray)
              return (
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flex: 1,
                    padding: 10,
                    paddingLeft: 10,
                    paddingRight: 10,
                    borderBottomColor: color.whiteHalf,
                    borderBottomWidth: buttonsArray.length - 1 == i ? 0 : 2,
                  }}
                  key={i}
                >
                  <RadioButton labelHorizontal={true} key={i}>
                    {/*  You can set RadioButtonLabel before RadioButtonInput */}

                    {/* selectedIndex.includes(obj.RowId) */ this.isExist(obj.RowId) && !isSimple ? (
                      <TouchableOpacity
                        onPress={() => {
                          onPress({ ...obj, details: valueItem.details }, i, 1)
                        }}
                      >
                        <View
                          style={{
                            height: 18,
                            width: 50,
                            backgroundColor: color.primaryColor,
                            borderRadius: 10,
                            justifyContent: "space-between",
                            alignItems: "center",
                            alignContent: "center",
                            flexDirection: "row",
                            left: -5,
                            paddingHorizontal: 10,
                          }}
                        >
                          <Text style={{ color: color.white, fontSize: 10 }}>
                            x{selectedQunatity ? selectedQunatity : 1}
                          </Text>

                          <Image
                            resizeMode={"contain"}
                            style={{ height: 10, width: 10 }}
                            source={getIcon("tick")}
                          />
                        </View>
                      </TouchableOpacity>
                    ) : /*  selectedIndex.includes(obj.RowId) */ this.isExist(obj.RowId) ? (
                      <TouchableOpacity
                        onPress={() => {
                          onPress({ ...obj, details: valueItem.details }, i, 1)
                        }}
                      >
                        <View
                          style={{
                            justifyContent: "center",
                            alignContent: "center",
                            alignItems: "center",
                            backgroundColor: color.primaryColor,
                            borderRadius: 18 / 2,
                            height: 18,
                            width: 18,
                          }}
                        ></View>
                      </TouchableOpacity>
                    ) : (
                          <RadioButtonInput
                            obj={obj}
                            index={i}
                            isSelected={/* selectedIndex.includes(obj.RowId) */ this.isExist(obj.RowId)}
                            onPress={() => {
                              onPress({ ...obj, details: valueItem.details }, i, 1)
                            }}
                            borderWidth={9}
                            buttonInnerColor={color.primaryColor}
                            buttonOuterColor={color.white}
                            buttonOuterSize={18}
                            buttonStyle={{}}
                            buttonWrapStyle={{}}
                          />
                        )}
                    <RadioButtonLabel
                      obj={{ label: obj.ModifierName, value: obj.ModifierName }}
                      index={i}
                      labelHorizontal={true}
                      onPress={() => {
                        onPress({ ...obj, details: valueItem.details }, i, 1)
                      }}
                      labelStyle={{ fontSize: 18, color: color.white, fontWeight: "500" }}
                      labelWrapStyle={{
                        width: !isSimple || obj.Price > 0 ? "65%" : "95%",
                      }}
                    />
                  </RadioButton>

                  {(!isSimple || obj.Price > 0) && (
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => {
                        onPress({ ...obj, details: valueItem.details }, i, 1)
                      }}
                    >
                      <PriceFormat showPlus={true} price={obj.Price} style={{ color: color.white }} />
                    </TouchableOpacity>
                  )}
                </View>
              )
            })}
        </RadioForm>
      </View>
    )
  }
}
export default React.memo(ACheckBox)
