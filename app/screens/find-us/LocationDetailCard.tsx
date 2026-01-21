import React, { useState } from "react"
import {
  View,
  ViewStyle,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  Platform,
  Dimensions,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Wallpaper, Text } from "../../components"
import { spacing, color } from "../../theme"
import getIcon from "../../components/utils/getIcon"
import { hasNotch } from "react-native-device-info"
import HeaderTop from "../../components/header/HeaderTop"
import { onCall } from "../../utils"
import FastImage from "react-native-fast-image"

export interface LocationDetailCardProps extends NavigationInjectedProps<{}> { }

export const LocationDetailCard: React.FunctionComponent<LocationDetailCardProps> = props => {
  //@ts-ignore
  const [store] = useState(props.route.params.store)
  const goToMap = (lat: any, lng: any, label: string) => {
    const scheme = Platform.select({ ios: "https://maps.google.com/maps?q=" ? "https://maps.google.com/maps?q=" : "googleMaps://app?q=", android: "geo:0,0?q=" })
    const latLng = `${lat},${lng}`
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    })

    Linking.openURL(url)
  }

  const { width } = Dimensions.get("window")

  return (
    <View style={FULL}>
      <Wallpaper />

      <HeaderTop
        onBackIconPress={() => {
          props.navigation.goBack()
        }}
        onRightIconPress={() => {
          props.navigation.navigate("Home")
        }}
        centerText={"FIND US"}
        leftText={"Back"}
        showLeft={true}
        showLeftText={true}
        showCenter={true}
      />
      <View style={style.parentContainer}>
        {Platform.OS === "ios" ? (
          <FastImage
            resizeMode="cover"
            style={{ width, height: 200 }}
            source={{ uri: store.ImgUrl, cache: FastImage.cacheControl.cacheOnly }}
          />
        ) : (
            <Image resizeMode="cover" style={{ width, height: 200 }} source={{ uri: store.ImgUrl }} />
          )}

        <View style={{ padding: 10 }}>
          <Text style={style.locationTitle}>{store.Address} </Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            onCall(store.Phones)
          }}
          style={style.row}
        >
          <Image style={{ height: 40, width: 40 }} source={getIcon("callRed")} />
          <Text style={style.text}>{store.Phones} </Text>
        </TouchableOpacity>
        <View style={style.row}>
          <Image style={{ height: 40, width: 40 }} source={getIcon("time")} />
          <Text style={style.text}>{store.OpeningHours}</Text>
        </View>

        <TouchableOpacity
          onPress={() => {
            goToMap(store.XLocation, store.YLocation, store.Name)
          }}
          style={style.row}
        >
          <Image style={{ height: 40, width: 40 }} source={getIcon("marker")} />
          <Text style={style.text}> Location </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const FULL: ViewStyle = { flex: 1, paddingTop: 10 }

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  parentContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  locationTitle: {
    fontSize: 32,
    color: color.primaryColor,
    fontFamily: "BrushUp",
  },
  row: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 10,
  },
  text: {
    fontSize: 16,
    color: color.white,
    paddingTop: 10,
    fontFamily: "Helvetica",
  },
})
