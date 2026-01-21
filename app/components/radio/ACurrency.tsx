import React, { Component } from "react"
import { Text, View } from "react-native"
import RadioForm, {
  RadioButtonInput,
  RadioButton,
  RadioButtonLabel,
} from "react-native-simple-radio-button"
import { color } from "../../theme"
import { fonts } from "../../theme/fonts"

interface Props {
  items?: any[]
  selectedIndex?: number | -1
  onPress?: (obj, i) => void
}
export default class ACurrency extends Component<Props> {
  render() {
    const { items, selectedIndex, onPress } = this.props
    return (
      <View style={{ padding: 10 }}>
        <RadioForm formHorizontal={true} animation={true}>
          {/* To create radio buttons, loop through your array of options */}
          {items.map((obj, i) => (
            <RadioButton labelHorizontal={true} key={i}>
              {/*  You can set RadioButtonLabel before RadioButtonInput */}
              <RadioButtonInput
                obj={obj}
                index={i}
                isSelected={selectedIndex == i}
                onPress={onPress}
                buttonInnerColor={selectedIndex == i ? color.primaryColor : "#fff"}
                buttonOuterColor={selectedIndex == i ? color.primaryColor : "#fff"}
                buttonSize={10}
                buttonOuterSize={20}
              />
              <RadioButtonLabel
                obj={obj}
                index={i}
                labelHorizontal={true}
                onPress={onPress}
                labelStyle={{ fontSize: 12, fontFamily: fonts.hLight, color: color.white }}
                labelWrapStyle={{ marginRight: 8}}
              />
            </RadioButton>
          ))}
        </RadioForm>
      </View>
    )
  }
}
