import React, { Component } from "react"
import { Text, View, StyleSheet, TouchableOpacity, Platform } from "react-native"
import Modal from "react-native-modal"
import { color } from "../../theme"
import { Picker } from "@react-native-picker/picker"

const Country = require("./CountryCodes.json")
let anotherCount = []
interface Props {
  getSelectedValue?: (selectedItem: string) => void
  isVisible?: boolean
}

export default class CountryModal extends Component<Props> {
  constructor(props) {
    super(props)

    this.state = {
      selectedValue: +672,
      wheeloickerSel: 0,
    }

    Country.map((val, index) => {
      anotherCount.push(`${val.name} (${val.dial_code})`)
    })
  }

  onItemSelected = selectedItem => {
    this.setState({
      wheeloickerSel: selectedItem,
    })
    if (typeof anotherCount[selectedItem] !== "undefined") {
      let selectedCountry = anotherCount[selectedItem]
      selectedCountry = selectedCountry.substring(selectedCountry.indexOf("("))

      selectedCountry = selectedCountry.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, "")
      selectedCountry = selectedCountry.replace(/\s/g, "")
      this.setState({ selectedValue: Number(selectedCountry) })
    }
  }
  render() {
    const { getSelectedValue, isVisible } = this.props
    ///@ts-ignore
    const { selectedValue, wheeloickerSel } = this.state
    return (
      <Modal style={{ margin: 0 }} isVisible={isVisible}>
        <View style={style.container}>
          <View
            style={{
              flex: 1,
              height: Platform.OS === "ios" ? 300 : 250,
              backgroundColor: "#fff",
              alignItems: "center",
            }}
          >
            <View style={style.doneButtonText}>
              <TouchableOpacity
                onPress={() => {
                  getSelectedValue(selectedValue)
                }}
              >
                <Text style={{ fontSize: 17, color: color.white }}>Done</Text>
              </TouchableOpacity>
            </View>

            {Platform.OS === "ios" ? (
              <Picker
                selectedValue={selectedValue}
                style={{ height: 100, width: "100%" }}
                onValueChange={(itemValue, itemIndex) => {
                  this.setState({ selectedValue: itemValue })
                  //  getSelectedValue(itemValue)
                }}
              >
                {Country.map((val, index) => {
                  return (
                    <Picker.Item
                      key={index}
                      label={`${val.name}(${val.dial_code})`}
                      value={val.dial_code}
                    />
                  )
                })}
              </Picker>
            ) : (
                <View style={style.wheelpickerCOntainer}></View>
              )}
          </View>
        </View>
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
    //backgroundColor: "red",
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
