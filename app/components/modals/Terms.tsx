import React, { Component } from "react"
import { Text, View, TouchableOpacity } from "react-native"
import Modal from "react-native-modal"
import { color } from "../../theme"
import { WebView } from "react-native-webview"
import { hasNotch } from "react-native-device-info"

interface Props {
  isVisible: boolean
  closeModal: () => void
}
export default class Terms extends Component<Props> {
  render() {
    const { isVisible, closeModal } = this.props
    return (
      <Modal style={{ margin: 0, top: hasNotch ? 20 : 0 }} isVisible={isVisible}>
        <View
          style={{
            height: 50,
            paddingRight: 10,
            backgroundColor: "#000",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          <TouchableOpacity onPress={closeModal}>
            <Text style={{ color: color.white, fontSize: 18 }}>Done</Text>
          </TouchableOpacity>
        </View>
        <View style={{ flex: 1, backgroundColor: color.white }}>
          <WebView source={{ uri: "https://www.deekduke.com/DDappprivacypolicy.htm" }} />
        </View>
      </Modal>
    )
  }
}
