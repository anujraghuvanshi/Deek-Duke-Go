import React, { useState, useEffect, Component } from "react"
import { View, Image, TouchableOpacity, Platform, Alert, Linking } from "react-native"
import styles from "./styles"
import { Header, Text } from "../../components"
import getIcon from "../../components/utils/getIcon"
import { useDispatch, useSelector } from "react-redux"
import { spinWheel as getSpinWheel, spinWheelWinner } from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import get from "lodash.get"
import { color } from "../../theme"
import Wheel from "../../components/Wheel/Wheel"
import SuccessModal from "../../components/successModal/SuccessModal.js"
import Geolocation from "@react-native-community/geolocation"

import { wheelSpinnerApi, getSpinWheelApi } from "../../api/LoyaltyApi"
import { openSettings, PERMISSIONS, request  } from "react-native-permissions"
import OpenSettings from "../../utils/OpenSettings"

Geolocation.setRNConfiguration({skipPermissionRequests: true});

const _settings = () => {
  openSettings().catch(() => console.warn("cannot open settings"))
}

const participants = [
  { Label: "0" },
  { Label: "1" },
  { Label: "2" },
  { Label: "3" },
  { Label: "4" },
  { Label: "5" },
]

class App extends Component {
  constructor(props) {
    super(props)

    this.state = {
      winnerValue: null,
      winnerIndex: null,
      started: false,
      wheelData: null,
      showWinnerModal: false,
      showWheelModal: false,
      winnerData: null,
    }
    this.child = null
    this.wheelData1 = {}
    this.indexSelected = null
  }

  componentDidMount() {

    request(
      Platform.select({
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
      })
      ).then(res => {
        if (res == "granted") {
          Geolocation.getCurrentPosition(
            info => {
              this.getSpinWheel(info.coords)
            },
            error => {
              this.setState({wheelData: {}})
              Alert.alert(
                "",
                "Device location is not enabled. You can enable from Settings > Location > Toggle Location Permission",
                [
                  { text: "Cancel", onPress: () => {
                    this.props.navigation.goBack()
                  }},
                  { text: "Open Settings", onPress: () => {
                    if (Platform.OS === "android") {
                      OpenSettings.generalSettings()
                    }else {
                      Linking.openSettings()
                    }
                    
                    setTimeout(() => {
                      this.props.navigation.goBack()
                    }, 200);
                  }},
                ],
                { cancelable: false },
              )
            },
          )
        } else {
          this.setState({wheelData: {}})
          Alert.alert(
            "",
            "Location Permission is Blocked. You can enable from Settings > Deek Duke Go > Permissions > Toggle Location Permission",
            [
              { text: "Cancel", onPress: () => {
                this.props.navigation.goBack()
              }},
              { text: "Open Settings", onPress: () => {
                _settings()
                setTimeout(() => {
                  this.props.navigation.goBack()
                }, 200);
              }},
            ],
            { cancelable: false },
          )
        }
      }
    );
  }

  getSpinWheel(coords) {
    getSpinWheelApi(coords).then(response1 => {
      
      this.setState({ 
        wheelData: {...response1.data, message: response1.message},
        showWheelModal: !response1.data.Id ? true : false
      })

      this.wheelData1 = response1.data

      if(!this.wheelData1.Id) return

      wheelSpinnerApi(parseInt(this.wheelData1.Id)).then(response2 => {

        if(!response2.status) {
          this.setState({ 
            wheelData: {message: response2.message},
            showWheelModal: !response2.status
          })

          return
        }

        let index = this.findWinnerIndx(response2?.data?.ConfigId)
        this.setState({ winnerData: response2 })
        if (index === 0) {
          this.indexSelected = this.wheelData1?.GameConfig.length
          this.setState({ winIndx: index })
        } else {
          this.indexSelected = index
          this.setState({ winIndx: index })
        }
      })
    }, err => {
    }).catch(err => {
    })
  }

  findWinnerIndx = spinWinnerId => {
    const { wheelData1 } = this
    for (let i = 0; i < wheelData1?.GameConfig.length; i++) {
      console.log(wheelData1?.GameConfig[i]?.ConfigId.toString() + "==" + spinWinnerId)
      if (wheelData1?.GameConfig[i]?.ConfigId.toString() === spinWinnerId) {
        return i
      }
    }
  }

  buttonPress = () => {
    this.setState({
      started: true,
    })
    this.child._onPress()
  }

  render() {
    const wheelOptions = {
      rewards: this.state.wheelData?.GameConfig,
      winner: this.indexSelected,
      colors: [color.primaryColor],
      knobSize: 30,
      textColor: "#000",
      borderWidth: 50,
      borderColor: "#fff",
      innerRadius: 20,
      duration: 6000,
      backgroundColor: color.white,
      textAngle: "horizontal",
      knobSource: getIcon("downArrow"),
      onRef: ref => (this.child = ref),
    }
    return (
      <View style={styles.container}>

      {this.state.showWheelModal && (
        <SuccessModal
          isVisible={this.state.showWheelModal}
          statusMessage={`UH-OH`}
          message={this.state.wheelData?.message}
          onClose={() => {
            this.setState(
              { showWheelModal: false },
              () => {
                this.props.navigation.goBack()
              }
            )
          }}
        />
      )}
        <Header
          rightText={this.state.wheelData?.WheelName}
          rightTextStyle={{flex: 10}}
          onLeftPress={() => {
            this.props.navigation.goBack()
          }}
          showLogoImage={true}
          showHeaderText={true}
          leftIcon={"bullet"}
          style={styles.header}
          showBackIcon={true}
          onMenuPress={() => {
            navigation.openDrawer()
          }}
        />
        <View style={styles.seprator} />

        {this.state.showWinnerModal && (
          <SuccessModal
            onClose={() => {
              this.props.navigation.goBack()
              this.setState({ showWinnerModal: false })
            }}
            isVisible={this.state.showWinnerModal}
            statusMessage={
              this.state.winnerData?.data !== null
                ? this.state.winnerData?.data?.LabelTitle
                : `UH-OH`
            }
            message={
              this.state.winnerData?.data !== null
                ? this.state.winnerData?.data?.Label
                : `Something went wrong try again`
            }
          />
        )}

        {this.state.wheelData !== null && this.indexSelected !== null && (
          <Text style={styles.spinRules}>{this.state.wheelData?.Description}</Text>
        )}

        <View
          style={{
            // marginTop: 200,
            // width: 20,
            // height: 20,
            alignSelf: "center",
          }}
        >
          {this.state.wheelData !== null && this.indexSelected !== null ? (
            <Wheel
              style={{ width: 20, height: 20 }}
              options={wheelOptions}
              getWinner={(value, index) => {
                this.setState({ showWinnerModal: true })
              }}
            />
          ) : null}
        </View>

        {this.state.wheelData !== null && this.indexSelected !== null && (
          <View style={styles.letsGoView}>
            <TouchableOpacity
              disabled={this.state.started}
              onPress={() => this.buttonPress()}
              style={styles.letsGoButton}
            >
              <Text style={styles.letsGoText}>Let's Go</Text>
            </TouchableOpacity>
          </View>
        )}
        {this.state.wheelData !== null && this.indexSelected !== null && (
          <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        )}

        <Loading
          isLoadings={this.state.wheelData === null && this.indexSelected === null ? true : false}
        />
      </View>
    )
  }
}

export default App
