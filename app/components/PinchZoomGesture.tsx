import React, { Component } from "react"
import { View, Animated, StyleSheet, TouchableWithoutFeedback, ImageStyle } from "react-native"
interface Props {
  url?: string
  imageStyle?: ImageStyle
}
export default class PinchZoomGesture extends Component<Props> {
  state = {
    opacity: new Animated.Value(0),
    toValue: 1,
    isZoomed: false,
    clickCount: 0,
  }

  onLoad = () => {
    Animated.timing(this.state.opacity, {
      toValue: this.state.toValue,
      duration: 500,
      useNativeDriver: true,
    }).start()
  }

  handlingTap() {
    const { clickCount } = this.state
    clickCount == 1
      ? //user tap twice so run this.onProductImageDoubleTap()
        this.Zoomer()
      : //user tap once so run this.imageTapped with setTimeout and setState
        //i set 1 sec for double tap, so if user tap twice more than 1 sec, it's count as one tap
        this.setState({ clickCount: 1 }, () => {
          setTimeout(() => {
            this.setState({ clickCount: 0 })
            // this.imageTapped()
          }, 1000)
        })
  }

  Zoomer = () => {
    const { toValue } = this.state
    this.setState({ toValue: toValue > 2 ? 1 : 6 }, () => {
      this.onLoad()
    })
  }
  render() {
    const { url, imageStyle } = this.props
    return (
      <View>
        <TouchableWithoutFeedback
          onPress={() => {
            this.handlingTap()
          }}
        >
          <Animated.Image
            onLoad={this.onLoad}
            {...this.props}
            source={{ uri: url }}
            style={[
              styles.image,
              {
                opacity: this.state.opacity,
                transform: [
                  {
                    scale: this.state.opacity.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.85, 1],
                    }),
                  },
                ],
              },
              imageStyle,
            ]}
          />
        </TouchableWithoutFeedback>
      </View>
    )
  }
}
const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 300,
  },
})
