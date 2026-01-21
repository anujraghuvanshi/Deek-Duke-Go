import React from "react"
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native"
import { color } from "../../theme"
import { fonts } from "../../theme/fonts"

interface InstructionProps {
  data: Array<any>
  onChecked: any
  selectedArr: any
  onRadioButton: () => any
}

const Instructions: React.FunctionComponent<InstructionProps> = ({
  data,
  onChecked,
  selectedArr,
  onRadioButton,
}) => {
  const findItem = item => {
    let index = selectedArr.findIndex(e => e.ID === item.ID)

    let found = index >= 0 ? true : false
    return found
  }

  const onRadio = (e: any, item: any, childArr: any[]) => {
    if (e.Title === "Contact-less Delivery") {
      let findValue = null

      for (let value in selectedArr) {
        findValue = childArr.find(element => selectedArr[value].ID == element.ID)
        if (findValue) {
          break
        }
      }

      if (!findValue) {
        onChecked(item)
      } else if (findValue && findValue.ID == item.ID) {
        let index = selectedArr.findIndex(e => e.ID === item.ID)
        let tempArr = [...selectedArr]
        tempArr.splice(index, 1)
        onRadioButton(tempArr)
      } else if (findValue && findValue.ID != item.ID) {
        let index = selectedArr.findIndex(e => e.ID === findValue.ID)
        let tempArr = [...selectedArr]
        tempArr[index] = item
        onRadioButton(tempArr)
      }
    }
  }

  return data.map((e: any, i, array) => {
    if (e.Title !== "Need Change") {
      return (
        <View key={i}>
          <View style={styles.container}>
            {e.Children && e.Children.length ? (
              <Image resizeMode="contain" style={styles.icon} source={{ uri: e.Icon }} />
            ) : (
              <TouchableOpacity
                onPress={() => onChecked(e)}
                style={{
                  height: 18,
                  width: 18,
                  borderRadius: 9,
                  justifyContent: "center",
                  backgroundColor: findItem(e) ? color.primary : "#fff",
                }}
              ></TouchableOpacity>
            )}

            <Text onPress={() => onChecked(e)} style={styles.title}>
              {e.Title}
            </Text>
          </View>
          {e.Children && e.Children.length ? (
            <View style={{ paddingLeft: 30, marginVertical: 5 }}>
              {e.Children.map((item, itemIndex, childArr) => {
                return (
                  <View key={itemIndex} style={[styles.container]}>
                    <TouchableOpacity
                      hitSlop={{ top: 10, right: 50, bottom: 10, left: 50 }}
                      onPress={() => onRadio(e, item, childArr)}
                      style={{
                        height: 18,
                        width: 18,
                        borderRadius: 18 / 2,
                        borderWidth: 1,
                        justifyContent: "center",
                        backgroundColor: findItem(item) ? color.primary : "white",
                      }}
                    ></TouchableOpacity>
                    <Text onPress={() => onRadio(e, item, childArr)} style={styles.childrenTitle}>
                      {item.Title}
                    </Text>
                  </View>
                )
              })}
            </View>
          ) : null}
        </View>
      )
    }
  })
}

export default Instructions

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  title: {
    color: "#fff",
    marginLeft: 15,
    fontFamily: fonts.hBold,
  },
  checkBox: {
    height: 12,
    width: 12,
    margin: 2,
  },
  childrenTitle: {
    color: "#fff",
    marginLeft: 15,
    fontFamily: fonts.hBold,
    fontSize: 12,
  },
  icon: {
    height: 22,
    width: 22,
  },
})
