import React, { useState, useEffect } from "react"
import { View, ViewStyle, StyleSheet, Platform, ScrollView, Image } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Wallpaper, Text } from "../../components"
import { spacing, color } from "../../theme"
import RNPickerSelect from "react-native-picker-select"
import InputField from "../../components/text-field/InputField"
import { useSelector, useDispatch } from "react-redux"
import { addAddress, editAddress } from "../../redux/actions"
import { Picker } from "@react-native-picker/picker"
import Loading from "../../components/loading/Loading"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import Geolocation from "@react-native-community/geolocation"
import Maps from "../../components/maps"
import _ from "lodash"
import getIcon from "../../components/utils/getIcon"
import { TouchableOpacity } from "react-native-gesture-handler"
import DeviceInfo from "react-native-device-info"
import CityModal from "../../components/CityModal"
import BottomButton from "../../components/button/BottomButton"

let hasNotch = DeviceInfo.hasNotch()

const addressTypePlaceholder = {
  label: "Select address type",
  value: null,
  color: "#9EA0A4",
}

var arrayholder = []

export interface AddAddressProps extends NavigationInjectedProps<{}> { }

const AddAddress: React.FunctionComponent<AddAddressProps> = props => {
  const dispatch = useDispatch()
  const allAdress = useSelector(state => state)
  const userAddresses = useSelector(state => state.settings.userAddresses)
  const addressTypes = useSelector(state => state.settings.addressTypes)
  const cities = useSelector(state => state.settings.cities)

  const isLoading = useSelector(state => state.addresses.isAddressLoad)

  const [addressID, setAddressID] = useState(null)
  const [state, setState] = useState<any>({})
  const [apartNo, setapartNo] = useState<string>()
  const [addressLine, setaddressLine] = useState<string>()
  const [company, setcompany] = useState<string>("")
  const [geoCoored, setGeoCoored] = useState<any>()
  const [isVisble, setVisible] = useState(false)

  const [addressState, setAddressState] = useState<object>({
    selectedAddress: null,
    Name: "",
    addressType: addressTypes[0],
    mergedTypeArr: [],
    cityArr: [],
  })

  const { selectedAddress, Name, addressType, mergedTypeArr, cityArr } = addressState

  const {
    route: { params },
  } = props
  console.log("Address State", addressState)

  useEffect(() => {
    let cityArr = []

    cities.map(e => {
      if (e.Cities && e.Cities.length) {
        e.Cities.map(item => {
          cityArr.push(item)
        })
      }
    })
    arrayholder = cityArr
    console.log("CITY ARRAY<><><><>", arrayholder, cityArr)
    setAddressState(s => ({ ...s, cityArr }))
    console.log("ADDRESS STATE OBJECT ARRAY<><><><>", addressState)

  }, [])

  useEffect(() => {
    if (!params.selectedAddress && userAddresses.length) {
      let merged = resultFilter(addressTypes, userAddresses)

      setAddressState(s => ({ ...s, mergedTypeArr: merged, addressType: merged[0] }))
    } else if (!userAddresses.length) {
      setAddressState(s => ({ ...s, mergedTypeArr: addressTypes, addressType: addressTypes[0] }))
    }

    if (_.get(params, "selectedAddress")) {
      let obj = addressTypes.find(e => e.ID === params.selectedAddress.TypeID)
      let cityObj = cityArr.find(e => e.ID == params.selectedAddress.CityId)

      setAddressState(s => ({
        ...s,
        selectedAddress: params.selectedAddress,
        Name: params.selectedAddress.Line1,
        addressType: obj,
      }))

      setapartNo(params.selectedAddress.Line2)
      setaddressLine(params.selectedAddress.AptNumber)
      setcompany(params.selectedAddress.CompanyName)
      setAddressID(params.selectedAddress.ID)

      setGeoCoored({
        latitude: Number(params.selectedAddress.XLocation),
        longitude: Number(params.selectedAddress.YLocation),
      })
      setState(cityObj || {})
    }
  }, [arrayholder])

  const resultFilter = (firstArray, secondArray) => {
    return firstArray.filter(
      firstArrayItem =>
        !secondArray.some(secondArrayItem => firstArrayItem.ID === secondArrayItem.TypeID),
    )
  }

  useEffect(() => {
    if (!geoCoored)
      Geolocation.getCurrentPosition(
        info => {
          setGeoCoored(info.coords)
        },
        error => {
          // console.log("error map location>>>>>>>>>>>>>", error)
        },
      )
  }, [])

  const saveAddress = () => {
    if (!Object.keys(addressType).length) {
      AlertHelper.show("error", "Error", "Address Type is required")
    } else if (!Object.keys(state).length) {
      AlertHelper.show("error", "Error", "City is required")
    } else if (!Name) {
      AlertHelper.show("error", "Error", "Street is required")
    } else if (!apartNo) {
      AlertHelper.show("error", "Error", "Building no is required")
    } else if (!addressLine) {
      AlertHelper.show("error", "Error", "Floor is required")
    } else if (addressType.ID == "54" && !company) {
      AlertHelper.show("error", "Error", "Company is required")
    } else proceed()
  }
  const proceed = () => {
    let geo = geoCoored || { latitude: 34.123, longitude: 35.6519 }

    if (addressID) {
      dispatch(
        editAddress({
          AddressType: addressType.ID,
          state,
          Name,
          apartNo,
          addressLine,
          company,
          addressID,
          geo,
        }),
      )
    } else {
      dispatch(
        addAddress({
          AddressType: addressType.ID,
          state,
          Name,
          apartNo,
          addressLine,
          company,
          geo,
        }),
      )
    }
  }

  const onSearchCity = text => {
    const newData = arrayholder.filter(item => {
      const itemData = `${item.CityName.toUpperCase()}`
      const textData = text.toUpperCase()
      return itemData.indexOf(textData) > -1
    })

    setAddressState(s => ({ ...s, cityArr: newData }))
  }

  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"Address"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showBackIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />
      <ScrollView style={{ backgroundColor: color.black }}>
        <View style={{ paddingHorizontal: 15, paddingBottom: 15 }}>
          <View style={[style.pickerView, { paddingTop: 0 }]}>
            {Platform.OS === "ios" ? (
              <View style={{ marginVertical: 10 }}>
                <RNPickerSelect
                  placeholder={addressTypePlaceholder}
                  value={addressType}
                  onValueChange={value => {
                    if (value) {
                      setAddressState(s => ({ ...s, addressType: value }))
                    } else {
                      alert("Please select valid data")
                    }
                  }}
                  items={
                    addressID
                      ? [{ label: addressType.Title, value: addressType }]
                      : mergedTypeArr.map(e => {
                        return { label: e.Title, value: e }
                      })
                  }
                  textInputProps={{ color: color.white }}
                />
              </View>
            ) : (
                <View>
                  <Picker
                    selectedValue={addressType}
                    style={style.pickerStyle}
                    onValueChange={(value: string) => {
                      setAddressState(s => ({ ...s, addressType: value }))
                    }}
                  >
                    {addressID ? (
                      <Picker.Item label={addressType.Title || ""} value={addressType} />
                    ) : (
                        mergedTypeArr.map((e, i) => <Picker.Item key={i} label={e.Title} value={e} />)
                      )}
                  </Picker>
                  <Image
                    style={{ position: "absolute", right: 10, height: 16, width: 16, top: 20 }}
                    source={getIcon("downArrow")}
                  />
                </View>
              )}
          </View>

          <View style={[style.pickerView, { paddingTop: 15, borderBottomWidth: 0 }]}>
            <View style={{ marginTop: 20 }}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => setVisible(true)}
                style={{ flexDirection: "row", justifyContent: "space-between" }}
              >
                <Text>{Object.keys(state).length ? state.CityName : "Select City"}</Text>
                <Image
                  style={{ height: 16, width: 16, marginRight: 12 }}
                  source={getIcon("downArrow")}
                />
              </TouchableOpacity>
              <View
                style={{ width: "100%", height: 0.5, backgroundColor: "gray", marginTop: 15 }}
              />
            </View>

            <InputField
              showLabelForceFully
              onChangeText={name => setAddressState(s => ({ ...s, Name: name }))}
              label={"Street"}
              textValue={Name}
            />

            <InputField
              showLabelForceFully
              onChangeText={change => setapartNo(change)}
              label={"Building"}
              textValue={apartNo}
            />
            <InputField
              showLabelForceFully
              onChangeText={change => setaddressLine(change)}
              label={"Floor"}
              textValue={addressLine}
            />

            {addressType && Object.keys(addressType).length && addressType.ID == "54" ? (
              <InputField
                showLabelForceFully
                // onChangeText={change => setcompany(change.replace(/[^a-zA-Z ]/g, ""))}
                onChangeText={change => setcompany(change)}

                label={"Company"}
                textValue={company}
              />
            ) : null}
          </View>
        </View>
        <Text
          style={{
            backgroundColor: color.darkGray,
            color: color.white,
            fontSize: 13,
            paddingLeft: 30,
            paddingVertical: 5,
          }}
        >
          PIN YOUR LOCATION
        </Text>
        <Maps
          onRegionChange={region => {
            setGeoCoored({ latitude: region.latitude, longitude: region.longitude })
          }}
          geoCoored={geoCoored}
        />
      </ScrollView>

      <BottomButton onPress={saveAddress} label={"SAVE"} />

      <Loading isLoadings={isLoading} />

      <CityModal
        visible={isVisble}
        data={cityArr}
        onChangeText={onSearchCity}
        onLeftPress={() => {
          setVisible(false)
          setAddressState(s => ({ ...s, cityArr: arrayholder }))
        }}
        onCityPress={item => setState(item)}
      />
    </View>
  )
}

export default React.memo(AddAddress)

const FULL: ViewStyle = { flex: 1 }

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  nextContainer: {
    height: 35,
    backgroundColor: color.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: hasNotch ? 37 : 0,
  },
  pickerStyle: {
    fontSize: 11,
    color: "#fff",
    paddingRight: 30,
  },
  pickerView: {
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderColor: "gray",
  },
  fontFam: {
    fontFamily: "Helvetica",
  },
})
