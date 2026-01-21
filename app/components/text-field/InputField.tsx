import React, { Component } from "react"
import { Text, View, StyleSheet, StyleProp, ViewStyle, TouchableOpacity } from "react-native"
import { color, spacing } from "../../theme"
import { TextInput } from "react-native-gesture-handler"
interface Props {
  //onTextChange?: () => void
  onChangeText?: (Changed: string) => void
  maxLength?: number
  label?: string
  labelColor?: string
  borderColor?: string
  doNotShowLabel?: boolean
  placeholderText?: string
  viewStyle?: StyleProp<ViewStyle>
  textValue?: string
  showAddButton?: boolean
  isEditable?: boolean
  onAddButtonPress?: () => void
  showLabelForceFully?: boolean
  onFocus?: (focused: boolean) => void
}
export default class InputField extends Component<Props> {
  constructor(props) {
    super(props)

    this.state = {
      isFocused: false,
    }
  }
  toggleFocus = () => {
    const { onFocus } = this.props
    //@ts-ignore
    const { isFocused } = this.state
    this.setState({ isFocused: !isFocused })
    onFocus && onFocus(!isFocused)
  }
  render() {
    //@ts-ignore
    const { isFocused } = this.state
    const {
      label,
      onChangeText,
      labelColor,
      borderColor,
      doNotShowLabel,
      placeholderText,
      viewStyle,
      textValue,
      showAddButton,
      onAddButtonPress,
      isEditable,
      maxLength,
      showLabelForceFully,
      onFocus,
      multiline,
    } = this.props
    // console.log("MULTILINE", multiline)
    return (
      <View
        style={
          viewStyle
            ? viewStyle
            : {
              paddingTop: 15,
              //   backgroundColor: "red",
              // height: 50,
              //justifyContent: "center",
              //alignItems: "center",
            }
        }
      >
        {(showLabelForceFully || (isFocused && !doNotShowLabel)) && (
          <View>
            <Text
              style={[
                style.fontFam,
                { fontSize: 13, color: labelColor ? labelColor : color.white },
              ]}
            >

              {label ? label : "Something"}
            </Text>
          </View>
        )}
        <TextInput
          onChangeText={chnage => onChangeText(chnage)}
          onFocus={this.toggleFocus}
          onBlur={this.toggleFocus}
          placeholder={placeholderText ? placeholderText : ""}
          placeholderTextColor="#FFF"
          style={{
            paddingVertical: 10,
            borderBottomWidth: 0.5,
            borderBottomColor: isFocused && labelColor ? labelColor : color.gray,
            color: color.white,
            fontFamily: "Helvetica",
            // paddingLeft: 10,
          }}
          value={textValue ? textValue : ""}
          editable={!isEditable}
          maxLength={maxLength ? maxLength : 150}
          multiline={multiline}
        />
        {showAddButton && (
          <TouchableOpacity
            onPress={onAddButtonPress}
            style={[style.setAdaddButton, { position: "absolute", right: 0, bottom: 5 }]}
          >
            <Text style={[style.fontFam, style.textColor]}>Add</Text>
          </TouchableOpacity>
        )}
      </View>
    )
  }
}
const style = StyleSheet.create({
  header: {
    paddingTop: spacing[6],
    // paddingHorizontal: 5,
    width: "100%",
    height: 80,
    backgroundColor: color.black,
    // margin: 30,
  },
  nextContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: color.primaryColor,
    zIndex: 1,
    padding: 10,
    alignItems: "center",
  },
  setAdaddButton: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    paddingHorizontal: 15,
    padding: 2,
    borderRadius: 3,
  },
  fontFam: { fontFamily: "Helvetica" },

  textColor: { color: color.primaryColor },
})
