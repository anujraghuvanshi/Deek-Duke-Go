import React from "react"
import { View, Modal, StyleSheet, Platform, FlatList, TextInput } from "react-native"
import { color, spacing } from "../../theme"
import { Header, Text } from "../../components"
import DeviceInfo from "react-native-device-info"

let hasNotch = DeviceInfo.hasNotch()

const CityModal = ({ visible, onLeftPress, data, onChangeText, onCityPress }) => {
  const renderSearchBar = () => {
    return (
      <TextInput style={styles.searchBar} placeholder="Search City" onChangeText={onChangeText} />
    )
  }

  const renderSavedCard = ({ item }) => {
    return (
      <Text
        onPress={() => {
          onCityPress(item)
          onLeftPress()
        }}
        style={styles.cityNameStyle}
      >
        {item.CityName}
      </Text>
    )
  }

  return (
    <Modal visible={visible} onRequestClose={onLeftPress} animationType="slide">
      <View style={styles.container}>
        <Header
          onLeftPress={onLeftPress}
          headerText={"Select City"}
          showHeaderText={true}
          leftIcon={"bullet"}
          style={styles.header}
          showBackIcon={true}
          titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
          onMenuPress={() => {
            props.navigation.openDrawer()
          }}
        />

        {renderSearchBar()}

        <FlatList
          style={{ paddingHorizontal: 30 }}
          data={data}
          renderItem={renderSavedCard}
          keyExtractor={(_, index) => index.toString()}
          ItemSeparatorComponent={() => <View style={styles.seprator} />}
          ListEmptyComponent={() => <Text style={styles.noCard}>No City Found</Text>}
        />
      </View>
    </Modal>
  )
}

export default CityModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: 60,
    backgroundColor: color.black,
  },
  circleCheckTopContainer: {
    height: 25,
    width: 25,
    borderRadius: 25 / 2,
    padding: 2,
    backgroundColor: "transparent",
    borderWidth: 0.6,
    borderColor: color.primaryColor,
    justifyContent: "center",
    alignItems: "center",
  },
  circleInnerContainer: {
    backgroundColor: color.primaryColor,
    height: 14,
    width: 14,
    borderRadius: 14 / 2,
  },
  seprator: {
    height: 1,
    backgroundColor: color.whiteHalf,
    width: "100%",
    marginVertical: 5,
  },
  validThruText: {
    fontSize: 13,
    opacity: 0.7,
    marginTop: 5,
  },
  listContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  totalAmount: {
    alignSelf: "center",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  checkoutButton: {
    height: 38,
    right: 0,
    left: 0,
    backgroundColor: color.primaryColor,
    zIndex: 1,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    bottom: hasNotch ? 37 : 0,
    marginTop: 30,
  },
  buttonText: {
    color: color.black,
    fontWeight: "bold",
    fontSize: 16,
  },
  noCard: {
    alignSelf: "center",
    marginVertical: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
  cityNameStyle: {
    marginVertical: 5,
  },
  searchBar: {
    height: 40,
    backgroundColor: color.white,
    margin: 30,
    borderRadius: 5,
    paddingHorizontal: 5,
  },
})
