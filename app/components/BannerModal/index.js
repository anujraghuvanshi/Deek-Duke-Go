import React from "react"
import {
  View,
  Modal,
  TouchableOpacity,
  Image,
  Dimensions,
  StyleSheet,
  Platform,
} from "react-native"
import Carousel, { Pagination } from "react-native-snap-carousel"
import getIcon from "../utils/getIcon"
import { color } from "../../theme"

const { width } = Dimensions.get("window")

const BannerModal = ({ visible, onClose, data, activeDotIndex, setIndex }) => {
  const renderItemBanner = ({ item }) => {
    return (
      <Image
        resizeMode="cover"
        style={{ width: "90%", height: "100%", margin: Platform.OS === "ios" ? 5 : 0 }}
        source={{
          uri: item.Url,
        }}
      />
    )
  }

  return (
    <Modal transparent visible={visible} onRequestClose={() => null} animationType="slide">
      <View style={styles.container}>
        {activeDotIndex === data.length - 1 ? (
          <TouchableOpacity
            onPress={onClose}
            style={styles.closeIconContainer}
            hitSlop={{ top: 20, right: 20, left: 20, bottom: 20 }}
          >
            <Image style={styles.closeIcon} source={getIcon("close")} />
          </TouchableOpacity>
        ) : (
          <View style={styles.closeIconContainer} />
        )}

        <View style={styles.bannerContainer}>
          <Carousel
            data={data}
            renderItem={renderItemBanner}
            sliderWidth={width}
            itemWidth={width}
            hasParallaxImages
            onSnapToItem={index => setIndex(index)}
          />
        </View>
        <Pagination
          dotsLength={data.length}
          activeDotIndex={activeDotIndex}
          dotColor={"#fff"}
          inactiveDotColor={color.gray}
        />
      </View>
    </Modal>
  )
}

export default BannerModal

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#000",
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
  },
  closeIconContainer: {
    height: 30,
    width: 30,
    marginLeft: 15,
  },
  bannerContainer: {
    height: "70%",
    margin: 20,
  },
  closeIcon: {
    height: 20,
    width: 20,
  },
})
