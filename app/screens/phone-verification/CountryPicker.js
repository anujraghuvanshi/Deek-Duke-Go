import React, { Component } from "react"
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView, Modal
} from "react-native"
import { color } from "../../theme"

const Country = require("../../components/modals/CountryCodes.json")

export default class CountryPicker extends Component {
  render() {
    const { getSelectedValue, isVisible, onBackButtonPress } = this.props
    ///@ts-ignore

    return (
      <Modal transparent animationType='slide'  visible={isVisible} onRequestClose={onBackButtonPress}>
        <TouchableOpacity activeOpacity={1} onPress={onBackButtonPress} style={style.container}>
          <View
            style={{
              flex: 1,
              height: "80%",
              backgroundColor: "#fff",
              alignItems: "center",
              width: "90%",
              alignSelf: 'center',
              borderRadius: 5
            }}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              {Country.map((val, index) => {
                return (
                  <TouchableOpacity key={index} style={{ height: 40, justifyContent: 'center' }} onPress={() => getSelectedValue(val.dial_code)}>
                    <Text style={{ fontSize: 14,marginLeft:12 ,fontFamily:"Montserrat-Medium"}}>{`${val.name}(${val.dial_code})`}</Text>
                  </TouchableOpacity>
                )
              })}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    )
  }
}
const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 20
  },
  doneButtonText: {
    height: 40,
    backgroundColor: color.black50,
    justifyContent: "center",
    alignItems: "flex-end",
    padding: 10,
    width: "100%",
  },
  wheelpickerCOntainer: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
})
