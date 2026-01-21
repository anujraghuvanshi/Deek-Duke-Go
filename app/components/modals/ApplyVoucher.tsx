import React, { Component } from "react"
import { Text, View, TouchableOpacity, StyleSheet } from "react-native"
import Modal from "react-native-modal"
import { color } from "../../theme"
interface Props {
  isVisible?: boolean
  closeModal?: () => void
}
export default class ApplyVoucher extends Component<Props> {
  render() {
    const { isVisible, closeModal } = this.props
    return (
      <Modal style={{ margin: 0 }} isVisible={isVisible}>
        <View style={{ paddingTop: 30, flex: 1 }}>
          <View
            style={{
              zIndex: 1,
              position: "absolute",
              backgroundColor: color.black50,
              bottom: 0,
              height: 400,
              width: "100%",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                paddingTop: 10,
                backgroundColor: color.gray50,
              }}
            >
              <TouchableOpacity onPress={closeModal}>
                <Text style={style.doneButton}>Done</Text>
              </TouchableOpacity>

              <Text style={style.headerText}>SELECT VOUCHER</Text>
            </View>
            <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
              <Text style={[style.doneButton]}> No Voucher </Text>
            </View>
          </View>
        </View>
      </Modal>
    )
  }
}
const style = StyleSheet.create({
  doneButton: { paddingHorizontal: 20, color: "#fff", fontWeight: "bold", fontSize: 17 },
  headerText: { paddingLeft: 50, color: "#fff", fontFamily: "BrushUp", fontSize: 23 },
})
