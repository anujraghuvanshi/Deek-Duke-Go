import React from "react"
import { View, Text, StyleSheet } from "react-native"
import { TouchableOpacity } from "react-native-gesture-handler"

export default function LoyaltyCornTxtSect({ topTxt, midTxt, bottomTxt, bottomClick }) {
  return (
    <View style={styles.container}>
      <Text style={styles.topTxt}>{topTxt}</Text>
      <Text style={styles.midTxt}>{midTxt}</Text>
      <TouchableOpacity onPress={bottomClick}>
        <Text style={styles.bottomTxt}>{bottomTxt}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
  },
  topTxt: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 27,
    fontFamily: "BrushUp",
    color: "#FBA928",
    alignSelf: "center",
  },
  midTxt: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 33,
    fontFamily: "BrushUp",
    color: "#fff",
    alignSelf: "center",
  },
  bottomTxt: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    alignSelf: "center",
    textDecorationLine: "underline",
  },
})
