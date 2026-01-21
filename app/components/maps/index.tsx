import React, { Component } from "react"
import { View, StyleSheet, Dimensions } from "react-native"
import MapView from "react-native-maps"

const { width } = Dimensions.get("window")

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: width,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  recent: {
    position: "absolute",
    zIndex: 1,
    right: 10,
    top: 10,
  },
})
let region = {
  latitude: 33.8938,
  longitude: 35.5018,
  latitudeDelta: 0.015,
  longitudeDelta: 0.0121,
}
interface Props {
  geoCoored?: any
  onRegionChange?: (region: any) => void
}
interface state {
  marginBottom?: number
}

export default class Maps extends Component<Props, state> {
  constructor(props) {
    super(props)
    this.state = {
      marginBottom: 1,
    }
  }

  componentDidMount() {
    this.setState({ marginBottom: 1 })
  }

  componentDidUpdate(prevProps) {
    if (prevProps.geoCoored !== this.props.geoCoored) {
      this.setState({ marginBottom: 1 })
    }
  }

  regionFrom(lat, lon, accuracy = 5) {
    return {
      latitude: lat,
      longitude: lon,
      latitudeDelta: 1,
      longitudeDelta: 1,
    }
  }

  render() {
    const { geoCoored, onRegionChange } = this.props
    const { marginBottom } = this.state
    return (
      <View style={styles.container}>
        <MapView
          provider="google"
          followsUserLocation
          style={[styles.map, { marginBottom }]}
          initialRegion={region}
          mapType="standard"
          minZoomLevel={13}
          showsUserLocation
          showsMyLocationButton
          onMapReady={() => this.setState({ marginBottom: 0 })}
          region={geoCoored && this.regionFrom(geoCoored.latitude, geoCoored.longitude)}
        >
          {geoCoored && (
            <MapView.Marker
              draggable
              coordinate={geoCoored}
              onDragEnd={data => {
                onRegionChange(data.nativeEvent.coordinate)
              }}
            />
          )}
        </MapView>
      </View>
    )
  }
}
