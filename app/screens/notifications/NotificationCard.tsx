import React, { Component } from "react"
import { View, Text, TouchableOpacity, Platform, StyleSheet, SafeAreaView } from "react-native"
import { color } from "../../theme"
import { fonts } from "../../theme/fonts"
// import moment from "moment"

interface Props {
  notification: any
  onConfirm: (notification: any, status: string) => any
}
export default class NotificationCard extends Component<Props> {
  render() {
    const { notification, onConfirm } = this.props
    console.log("NOTIFCATION<><><><>", notification)
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{notification.Title}</Text>

        {/* <Text style={styles.date}>
          {moment(notification.CreateTime).format("YYYY-DD-MM")} at{" "}
          {moment(notification.CreateTime).format("HH:MM")}
        </Text> */}
        <Text style={styles.title}>{notification.Details}</Text>

        {notification.ConfirmationStatus === "pending" && notification.HasConfirmation == 1 ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 15,
            }}
          >
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => onConfirm(notification, "canceled")}
            >
              <Text style={[styles.confirmText, { color: color.error }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => onConfirm(notification, "accepted")}
            >
              <Text style={styles.confirmText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    borderBottomColor: color.gray,
    borderBottomWidth: 1,
  },
  title: {
    color: color.white,
    fontSize: 14,
    fontFamily: fonts.hBold,
  },
  date: {
    color: "red",
    fontSize: 13,
    fontFamily: "Helvetica",
    marginBottom: Platform.OS === "ios" ? 8 : 0,
  },
  confirmButton: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    borderRadius: 3,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    width: "28%",
  },
  confirmText: {
    fontFamily: "Helvetica",
    fontSize: 14,
    color: color.primaryColor,
  },
  cancelButton: {
    borderColor: color.error,
    borderWidth: 1,
    borderRadius: 3,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    width: "28%",
  },
})
