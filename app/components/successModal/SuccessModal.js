import React from "react"
import { View, Text, Modal, StyleSheet, Image, TouchableOpacity } from "react-native"
import getIcon from "../utils/getIcon"
import { color, fonts } from "../../theme"
import { closeSuccesModal } from "../../redux/actions"
import { useDispatch, useSelector } from "react-redux"

const SuccessModal = ({ isVisible, statusMessage, message, onClose, scanAgain, onCancel }) => {
  const dispatch = useDispatch()
  return (
    <Modal
      transparent
      animationType="slide"
      visible={isVisible}
      onRequestClose={onClose ? onClose : () => dispatch(closeSuccesModal())}
    >
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={styles.headerContainer}>
            <Text style={styles.header}></Text>
            <TouchableOpacity
              hitSlop={{ left: 20, right: 10, top: 10, bottom: 20 }}
              onPress={onClose ? onClose : () => dispatch(closeSuccesModal())}
              style={styles.closeContainer}
            >
              <Image resizeMode="contain" style={styles.closeIcon} source={getIcon("close")} />
            </TouchableOpacity>
            <Text style={[styles.invite, { paddingHorizontal: 20 }]}>{`${statusMessage}`}</Text>
          </View>

          <View style={{ padding: 25, backgroundColor: '#fffcf2' }}>
            <Text style={[styles.invite, { color: color.black }]}>{`${message}`}</Text>
          </View>

          {onCancel !== undefined && (
            <View
              style={{
                backgroundColor: color.primaryColor,
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 10,
              }}
            >
              <TouchableOpacity
                style={{
                  borderRightWidth: 1,
                  width: "50%",
                  borderColor: "#888",
                  paddingRight: 5,
                }}
                onPress={onCancel}
              >
                <Text style={[styles.invite, { color: "#888" }]}>{`Cancel`}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: "50%",
                  borderColor: "#888",
                  justifyContent: "center",
                }}
                onPress={scanAgain}
              >
                <Text
                  style={[
                    styles.invite,
                    { color: "#888", textAlign: "center", textAlignVertical: "center" },
                  ]}
                >{`Scan Again`}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
}

export default SuccessModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000070",
  },
  innerContainer: {
    width: "90%",
    borderRadius: 5,
    backgroundColor: color.white,
  },
  headerContainer: {
    height: 80,
    backgroundColor: color.primaryColor,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    fontSize: 20,
    fontFamily: fonts.hBold,
    color: color.white,
  },
  closeContainer: {
    position: "absolute",
    right: 15,
    top: 10,
  },
  closeIcon: {
    height: 18,
    width: 18,
  },
  refer: {
    marginVertical: 20,
    fontSize: 16,
    textDecorationLine: "underline",
    textAlign: "center",
  },
  invite: {
    fontSize: 23,
    textAlign: "center",
    fontFamily: "BrushUp",
  },
  buttonContainer: {
    alignSelf: "center",
    marginTop: 5,
    marginBottom: 20,
    height: 40,
    width: "45%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: color.primaryColor,
    borderRadius: 5,
  },
  continueText: {
    color: color.white,
    fontSize: 18,
    fontFamily: fonts.hBold,
  },
})
