import React from "react"
import { Modal, View, Text, TouchableOpacity, Image, StyleSheet } from "react-native"
import { color, fonts } from "../../theme"
import getIcon from "../utils/getIcon"

const PopUpModal = ({ isVisible, onClose, message }) => {
  return (
    <Modal transparent visible={isVisible} onRequestClose={onClose}>
      <TouchableOpacity style={styles.container} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity onPress={null} style={styles.innerContainer}>
          <View style={styles.headerContainer}>
            <Text style={styles.header}>UH-OH!</Text>
            <TouchableOpacity
              hitSlop={{ left: 20, right: 10, top: 10, bottom: 20 }}
              onPress={onClose}
              style={styles.closeContainer}
            >
              <Image resizeMode="contain" style={styles.closeIcon} source={getIcon("close")} />
            </TouchableOpacity>
          </View>

          <Text style={styles.message}>{message}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  )
}

export default PopUpModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00000070",
  },
  innerContainer: {
    width: "90%",
    height: "28%",
    borderRadius: 5,
    backgroundColor: color.white,
  },
  headerContainer: {
    height: "30%",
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
  message: {
    marginTop: "5%",
    fontSize: 18,
    fontFamily: fonts.helevetica,
    textAlign: "center",
    marginHorizontal: 10,
  },
})
