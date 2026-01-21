import React, { Component } from "react"
import { Text, View, TouchableOpacity, StyleSheet } from "react-native"

interface Props {
  title?: string
  isActive?: boolean
  onClick?: () => void
}
export default class TabItem extends Component<Props> {
  constructor(props) {
    super(props)
    const { isActive } = this.props
    this.state = {
      isActive: isActive,
    }
  }

  render() {
    const { title, onClick } = this.props
    //@ts-ignore
    const { isActive } = this.state
    return (
      <React.Fragment>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={() => {
              onClick()
              this.setState({ isActive: !isActive })
            }}
            style={[styles.item, { backgroundColor: isActive ? "red" : "transparent" }]}
          >
            <Text style={styles.title}>{title}</Text>
          </TouchableOpacity>

          {isActive && this.props.children}
        </View>
      </React.Fragment>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: Constants.statusBarHeight,
  },
  item: {
    backgroundColor: "transparent",
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 6,
  },
  title: {
    fontSize: 18,
    color: "#fff",
  },
})
