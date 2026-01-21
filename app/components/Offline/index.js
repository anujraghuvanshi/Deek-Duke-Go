import React, { PureComponent } from "react"
import { Dimensions, StyleSheet } from "react-native"
import NetInfo from "@react-native-community/netinfo"
import { connect } from "react-redux"
import { bindActionCreators } from "redux"
import { onlineStatus } from "../../redux/actions"

const { width } = Dimensions.get("window")

class OfflineNotice extends PureComponent {
  componentDidMount() {
    NetInfo.addEventListener(this.handleConnectivityChange)
  }

  handleConnectivityChange = isConnected => {
    const { onlineStatus } = this.props
    onlineStatus(isConnected.isConnected)
  }

  render() {
    return null
  }
}

const styles = StyleSheet.create({
  offlineContainer: {
    backgroundColor: "#b52424",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    width,
    position: "absolute",
    bottom: 0,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  offlineText: { color: "#fff" },
})

const mapDispatch = dispatch => ({
  onlineStatus: bindActionCreators(onlineStatus, dispatch),
})

export default connect(null, mapDispatch)(OfflineNotice)
