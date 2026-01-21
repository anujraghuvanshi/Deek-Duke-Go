import React from "react"
import { View, Text, Modal, StyleSheet, Image, TouchableOpacity } from "react-native"
import getIcon from "../utils/getIcon"
import { color, fonts } from "../../theme"

const SpreadWord = ({ isVisible, onClose, onContinue, title, subTitle, details, moreInfo }) => {
  return (
    <Modal transparent animationType="slide" visible={isVisible} onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={styles.headerContainer}>
            <Text style={styles.header}>{title}</Text>
            <TouchableOpacity
              hitSlop={{ left: 20, right: 10, top: 10, bottom: 20 }}
              onPress={onClose}
              style={styles.closeContainer}
            >
              <Image resizeMode="contain" style={styles.closeIcon} source={getIcon("close")} />
            </TouchableOpacity>
          </View>

          <View style={{ paddingHorizontal: 20 }}>
            <Text style={styles.refer}>{subTitle}</Text>

            <Text style={styles.invite}>{details}</Text>
            <Text style={styles.invite}>{moreInfo}</Text>

            {/* <Text style={styles.invite}>
              Invite another 2 friends and you will win 300 stars and 15,000 LBP if you are a
              Champion or 30,000 LBP if you are a Hero.
            </Text>

            <Text style={styles.invite}>
              In order to gain stars each friend should download and order at least 1 time.
            </Text> */}
          </View>

          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => {
              onClose()
              onContinue()
            }}
          >
            <Text style={styles.continueText}>CONTINUE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export default SpreadWord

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
    fontFamily: 'BrushUp',
    color: color.black,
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
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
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
    fontFamily: 'BrushUp',
    color: color.black
  },
})
