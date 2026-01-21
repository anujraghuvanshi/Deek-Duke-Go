import React from "react"
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
} from "react-native"
import { color, fonts, spacing } from "../../theme"
import getIcon from "../utils/getIcon"
import { get } from "lodash"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

const ContactModal = ({ isVisible, onClose, data, onContact, onChangeText }) => {
  const renderContacts = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.contactContainer}
        onPress={() => {
          onContact(item)
          onClose()
        }}
      >
        <Text style={styles.contactName}>
          {get(item, "displayName") ? get(item, "displayName") : get(item, "givenName")}
        </Text>
        <Text style={styles.contactNumber}>{get(item, "phoneNumbers[0].number", "")}</Text>
      </TouchableOpacity>
    )
  }

  const renderSearchBar = () => {
    return (
      <TextInput
        style={styles.searchBar}
        placeholder="Search Contact"
        onChangeText={onChangeText}
      />
    )
  }

  return (
    <Modal animationType="slide" visible={isVisible} onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={styles.headerContainer}>
            <Text style={styles.contactText}>Contact List</Text>

            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 20, right: 20, left: 20, bottom: 20 }}
            >
              <Image style={styles.closeIcon} source={getIcon("close")} />
            </TouchableOpacity>
          </View>

          {renderSearchBar()}

          <View style={styles.listContainer}>
            <FlatList
              style={{ flex: 1 }}
              data={data}
              renderItem={renderContacts}
              ItemSeparatorComponent={() => <View style={styles.seprator} />}
              keyExtractor={(_, index) => index.toString()}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default ContactModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: color.black,
  },
  innerContainer: {
    height: "100%",
    backgroundColor: color.black,
    alignItems: "center",
    width: "100%",
    alignSelf: "center",
    borderRadius: 5,
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  closeIcon: {
    height: 20,
    width: 20,
    marginRight: 20,
  },
  contactContainer: {
    width: "100%",
    marginVertical: 10,
    padding: 10,
  },
  seprator: {
    height: 1,
    width: "100%",
    backgroundColor: color.darkGray,
    opacity: 0.6,
  },
  contactName: {
    color: "#fff",
    fontSize: 15,
    fontFamily: fonts.hBold,
  },
  contactNumber: {
    color: "#fff",
    fontSize: 13,
    fontFamily: fonts.hRegular,
    marginTop: 5,
  },
  headerContainer: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "70%",
    paddingTop:
      spacing[hasNotch && Platform.OS === "ios" ? 6 : !hasNotch && Platform.OS === "ios" ? 4 : 2],
  },
  contactText: {
    color: color.primaryColor,
    fontFamily: "BrushUp",
    fontSize: 24,
  },
  listContainer: {
    flex: 1,
    marginVertical: 0,
    width: "100%",
  },
  searchBar: {
    height: 40,
    backgroundColor: color.white,
    margin: 30,
    borderRadius: 5,
    width: "100%",
    paddingHorizontal: 5,
  },
})
