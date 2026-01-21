import React, { Component } from "react"
import { Text, View, Image } from "react-native"
import RadioForm, {
  RadioButtonInput,
  RadioButton,
  RadioButtonLabel,
} from "react-native-simple-radio-button"
import { color } from "../../theme"
import getIcon from "../utils/getIcon"
import { TouchableOpacity } from "react-native-gesture-handler"
interface Props {
  onPress?: (itemIndex: number) => void
  selectedIndex?: any
  selectedQunatity?: number
  buttonsArray?: any[]
}
var radio_btn = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]
export default class GenderRadioBox extends Component<Props> {
  constructor(props) {
    super(props)

    this.state = {
      selectedIndex: -1,
    }
  }
  /* 
  onSelect = index => {
    console.log("index", index)

    this.setState({
      selectedIndex: index,
    })
  }  */
  render() {
    const { onPress, selectedIndex } = this.props
    return (
      <View>
        <RadioForm animation={true} formHorizontal={true}>
          {/* To create radio buttons, loop through your array of options */}
          {radio_btn.map((obj, i) => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flex: 1,
                padding: 5,
              }}
              key={i}
            >
              <TouchableOpacity
                onPress={() => {
                  onPress(i)
                }}
                activeOpacity={0.7}
                style={{
                  height: 25,
                  width: 25,
                  borderRadius: 25 / 2,
                  borderWidth: 2,
                  borderColor: selectedIndex == i ? color.primary : color.white,
                  backgroundColor: selectedIndex == i ? color.primary : "transparent",
                }}
              />

              <Text
                onPress={() => {
                  onPress(i)
                }}
                style={{ fontSize: 18, color: color.white, marginLeft: 15 }}
              >
                {obj.label}
              </Text>
            </View>
          ))}
        </RadioForm>
      </View>
    )
  }
}
