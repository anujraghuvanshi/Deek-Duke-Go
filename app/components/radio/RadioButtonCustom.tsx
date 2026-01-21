import React, { Component } from "react"
import { Text, View, Image } from "react-native"
import RadioForm, {
  RadioButtonInput,
  RadioButton,
  RadioButtonLabel,
} from "react-native-simple-radio-button"
import { color } from "../../theme"
import getIcon from "../utils/getIcon"
import formatMoney from "../../utils/moneyFormat"
interface Props {
  onPress?: (selectedItem: any, itemIndex: number) => void
  selectedIndex?: any
  selectedQunatity?: number
  buttonsArray?: any[]
  isSimple?: boolean
}
export default class RadioButtonCustom extends Component<Props> {
  constructor(props) {
    super(props)

    this.state = {
      selectedIndex: -1,
    }
  }

  onSelect = index => {
    this.setState({
      selectedIndex: index,
    })
  }
  render() {
    const { onPress, selectedIndex, selectedQunatity, buttonsArray, isSimple } = this.props

    ///console.log(" buttonsArray", buttonsArray)

    //@ts-ignore
    //   const { selectedIndex } = this.state
    return (
      <View>
        <RadioForm animation={true}>
          {/* To create radio buttons, loop through your array of options */}
          {// [
          //   { label: "Chilli Dip", value: 0 },
          //   { label: "Honey Mustred", value: 1 },
          //   { label: "Call Bbefore Som", value: 3 },
          // ]

          buttonsArray.map((obj, i) => (
            /*  console.log("obj", obj), */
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

                {selectedIndex == i && !isSimple ? (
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
                      // padding: 4,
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
                ) : (
                  <RadioButtonInput
                    obj={obj}
                    index={i}
                    isSelected={selectedIndex == i}
                    onPress={() => {
                      onPress(obj, i)
                    }}
                    borderWidth={15}
                    buttonInnerColor={color.primaryColor}
                    buttonOuterColor={color.white}
                    buttonSize={20}
                    buttonOuterSize={30}
                    buttonStyle={{}}
                    buttonWrapStyle={{}}
                  />
                )}
                <RadioButtonLabel
                  obj={obj}
                  index={i}
                  labelHorizontal={true}
                  onPress={() => {
                    onPress(obj, i)
                  }}
                  labelStyle={{ fontSize: 18, color: color.white }}
                  labelWrapStyle={{}}
                />
              </RadioButton>

              {!isSimple && (
                <Text style={{ color: color.white }}>
                  +{formatMoney(obj.Price)}
                  LBP
                </Text>
              )}
            </View>
          ))}
        </RadioForm>
      </View>
    )
  }
}
