import React from "react"
import { View, Modal, StyleSheet, Platform, FlatList, TouchableOpacity } from "react-native"
import { color, spacing } from "../../theme"
import { Header, Text } from "../../components"
import DeviceInfo from "react-native-device-info"
import { fonts } from "../../theme/fonts"
import formatMoney from "../../utils/moneyFormat"
import get from "lodash.get"

let hasNotch = DeviceInfo.hasNotch()

const SavedCardsModal = ({
  cardArr,
  totalAmount,
  visible,
  onLeftPress,
  selectedCard,
  onCardSelection,
  onPay,
  defaultCurrency,
  onDelete,
}) => {
  const onCardPress = item => {
    onCardSelection(item)
  }

  const renderSavedCard = ({ item }) => {
    const disable = defaultCurrency ? (defaultCurrency == item.Currency ? false : true) : false

    return (
      <View style={styles.listContainer}>
        <TouchableOpacity
          disabled={disable}
          hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          onPress={() => onCardPress(item)}
          style={[
            styles.circleCheckTopContainer,
            {
              borderColor: disable ? color.darkGray : color.primary,
            },
          ]}
        >
          {get(selectedCard, "Id") == item.Id ? <View style={styles.circleInnerContainer} /> : null}
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 15 }}>
          <TouchableOpacity activeOpacity={1} onPress={() => onCardPress(item)}>
            <Text
              disabled={disable}
              style={{
                fontSize: 17,
                color: disable ? color.darkGray : color.white,
                fontFamily: fonts.hLight,
              }}
            >
              {item.Card}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginVertical: 5,
                marginLeft: 5,
              }}
            >
              <Text style={(styles.validThruText, disable ? { color: color.darkGray } : {})}>
                Valid Thru {`${item.Expiry.slice(0, 2)}/${item.Expiry.slice(2)}, ${item.Brand}`}
              </Text>
            </View>
          </TouchableOpacity>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text
              style={[
                styles.validThruText,
                disable ? { color: color.darkGray } : {},
                { marginTop: 0, marginLeft: 5 },
              ]}
            >
              Currency: {item.Currency}
            </Text>
            {get(selectedCard, "Id") == item.Id ? (
              <Text onPress={() => onDelete(item.Id)} style={{ color: color.error }}>
                Delete
              </Text>
            ) : null}
          </View>
        </View>
      </View>
    )
  }

  return (
    <Modal visible={visible} onRequestClose={onLeftPress} animationType="slide">
      <View style={styles.container}>
        <Header
          onLeftPress={onLeftPress}
          headerText={"Saved Cards"}
          showHeaderText={true}
          leftIcon={"bullet"}
          style={styles.header}
          showBackIcon={true}
          titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
          onMenuPress={() => {
            props.navigation.openDrawer()
          }}
        />

        <View style={{ flex: 1, justifyContent: "space-between" }}>
          {/*Cards Map  */}

          <FlatList
            style={{ paddingHorizontal: 20 }}
            data={cardArr}
            renderItem={renderSavedCard}
            keyExtractor={(_, index) => index.toString()}
            ItemSeparatorComponent={() => <View style={styles.seprator} />}
            ListEmptyComponent={() => <Text style={styles.noCard}>No Cards Found</Text>}
          />

          {/* Bottom Button */}
          {cardArr.length ? (
            <View>
              <Text style={styles.totalAmount}>{formatMoney(totalAmount)} LBP</Text>

              <TouchableOpacity onPress={onPay} style={styles.checkoutButton}>
                <Text style={styles.buttonText}>Pay</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  )
}

export default SavedCardsModal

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
    width: "88%",
    marginVertical: 5,
    marginLeft: 35,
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
})
