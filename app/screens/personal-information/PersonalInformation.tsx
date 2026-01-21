import React, { useState, useEffect } from "react"
import {
  View,
  ViewStyle,
  StyleSheet,
  Switch,
  Platform,
  TouchableOpacity,
  ImageBackground,
} from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { useSelector, useDispatch } from "react-redux"
import InputField from "../../components/text-field/InputField"
import Label from "../../components/label/Label"
import BottomButton from "../../components/button/BottomButton"
import { registerUser } from "../../redux/actions"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import DateTimePicker from "@react-native-community/datetimepicker"
import Loading from "../../components/loading/Loading"
import ImagePicker from "react-native-image-picker"
import { ScrollView } from "react-native-gesture-handler"
import GenderRadioBox from "../../components/radio/GenderRadioBox"
import getIcon from "../../components/utils/getIcon"
import { AndroidBackHandler } from "../../components/AndroidBackHandler"

export interface PersonalProps extends NavigationInjectedProps<{}> {}

export const PersonalInformation: React.FunctionComponent<PersonalProps> = props => {
  const entireState = useSelector(state => state)
  const dispatch = useDispatch()
  var reqID = entireState.requestId.requestId
  function formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear()

    if (month.length < 2) month = "0" + month
    if (day.length < 2) day = "0" + day

    return [year, month, day].join("-")
  }
  const { phoneNumber, country, email } = entireState.auth.phoneAndCountryCode
  console.log(email, "requesi id persoma", entireState, email)
  const [firstName, setFirstName] = useState<string>()
  const [lastName, setLastName] = useState<string>()
  const [gender, setGender] = useState<number>(0)
  const [isEnabledPush, setIsEnabledPush] = useState(false)
  const [isEnabledBeacon, setIsEnabledBeacon] = useState(false)
  const [date, setDate] = useState(new Date())
  const [dob, setDob] = useState<string>(formatDate(date))
  const [show, setShow] = useState(false)
  const [photo, setphoto] = useState<any>(getIcon("profileMale"))
  const [erroMessage, setErroMessage] = useState<string>()
  const [loading, setLoadingg] = useState(false)
  const togglePush = () => setIsEnabledPush(previousState => !previousState)
  const toggleBeacon = () => setIsEnabledBeacon(previousState => !previousState)
  const [photoObj, setPhotoObj] = useState()

  const selectPhoto = () => {
    const options = {
      title: "Select Avatar",
      storageOptions: {
        skipBackup: true,
        path: "images",
      },
      maxWidth: 200,
      maxHeight: 200,
      quality: 0.5,
    }

    ImagePicker.showImagePicker(options, response => {
      console.log("Response = ", response)

      if (response.didCancel) {
        console.log("User cancelled image picker")
      } else if (response.error) {
        console.log("ImagePicker Error: ", response.error)
      } else if (response.customButton) {
        console.log("User tapped custom button: ", response.customButton)
      } else {
        const source = { uri: response.uri }

        // You can also display the image using data:
        // const source = { uri: 'data:image/jpeg;base64,' + response.data };
        setphoto(source)
        setPhotoObj(response)
      }
    })
  }
  const validateEmail = email => {
    var re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return re.test(email)
  }
  const save = () => {
    if (!firstName) {
      AlertHelper.show("error", "Error", "First name is required")
    } else if (!lastName) {
      AlertHelper.show("error", "Error", "Last name is required")
    } else if (!email) {
      AlertHelper.show("error", "Error", "Email is required")
    } else if (!validateEmail(email)) {
      AlertHelper.show("error", "Error", "Please enter valid email")
    } else if (!dob) {
      AlertHelper.show("error", "Error", "Date of birth required")
    } else proceed()
  }
  const proceed = () => {
    setLoadingg(true)

    dispatch(
      registerUser({
        firstName,
        lastName,
        email,
        gender,
        dob,
        isEnabledPush,
        isEnabledBeacon,
        reqID,
        phoneNumber,
        country,
        photo: photoObj,
      }),
    )
  }
  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date
    setShow(Platform.OS === "ios")
    setDate(currentDate)
    setDob(formatDate(currentDate))
  }
  const showDatepicker = () => {
    setShow(!show)
  }
  useEffect(() => {
    const { error, auth } = entireState
    if (Object.keys(error.hasError).length > 0) {
      setLoadingg(false)
      setErroMessage(error.hasError.error)
    }
    if (auth.isRegister) {
      setLoadingg(false)
      props.navigation.navigate("Home", { courosel: true })
    }
  }, [entireState])

  const onBackPress = () => {
    return true
  }

  return (
    <AndroidBackHandler onBackPress={onBackPress}>
      <View style={FULL}>
        <Wallpaper />

        <Header
          onLeftPress={() => {
            props.navigation.goBack()
          }}
          headerText={"PERSONAL INFORMATION"}
          showHeaderText={true}
          leftIcon={"bullet"}
          style={styles.header}
          titleStyle={{ fontSize: 27 }}
        />
        <ScrollView style={{ backgroundColor: color.black50, opacity: 0.5 }}>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <TouchableOpacity
              style={{
                marginTop: 15,
              }}
              onPress={selectPhoto}
            >
              <ImageBackground
                source={photo}
                style={{
                  height: 100,
                  width: 100,
                  backgroundColor: "gray",
                  borderRadius: 50,
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              ></ImageBackground>
            </TouchableOpacity>
            <Label label={"Upload Photo"} labelColor={color.primary} />
          </View>
          <View style={{ padding: 10 }}>
            <Label label={"First Name"} labelColor={color.primary} />
            <InputField
              viewStyle={styles.viewStyle}
              doNotShowLabel
              onChangeText={change => setFirstName(change)}
              textValue={firstName}
              maxLength={40}
            />
            <Label label={"Last Name"} labelColor={color.primary} />
            <InputField
              viewStyle={styles.viewStyle}
              doNotShowLabel
              onChangeText={change => setLastName(change)}
              textValue={lastName}
              maxLength={40}
            />
            <Label label={"Email"} labelColor={color.primary} />
            <InputField viewStyle={styles.viewStyle} doNotShowLabel textValue={email} isEditable />
            <Label label={"Date of Birth"} labelColor={color.primary} />
            <Text
              onPress={showDatepicker}
              style={{
                borderBottomWidth: 0.5,
                borderBottomColor: color.gray,
                marginTop: 15,
                paddingBottom: 5,
                fontSize: 13,
                fontFamily: "Helvetica",
                letterSpacing: 1,
              }}
            >
              {dob}
            </Text>
            {show && (
              <DateTimePicker
                testID="dateTimePicker"
                timeZoneOffsetInMinutes={0}
                value={date}
                mode={"date"}
                is24Hour={true}
                display="default"
                onChange={onChange}
                textColor={"#fff"}
                maximumDate={new Date()}
              />
            )}
            <Label label={"Gender"} labelColor={color.primary} />
            <View>
              <GenderRadioBox
                onPress={value => {
                  setGender(value)
                }}
                selectedIndex={gender}
              />
            </View>
          </View>
          <View>
            <View
              style={{
                borderTopWidth: 0.5,
                borderTopColor: color.gray,
                marginVertical: 20,
                padding: 5,
                paddingTop: 30,
                paddingHorizontal: 10,
              }}
            >
              <Text style={{ color: color.primary, fontSize: 18, fontWeight: "bold" }}>
                Settings
              </Text>
            </View>
            <View style={styles.toggleStyle}>
              <Switch
                trackColor={{ false: "#767577", true: color.primaryColor }}
                thumbColor={isEnabledPush ? color.white : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={togglePush}
                value={isEnabledPush}
              />
              <Text style={[styles.fontFam, { fontSize: 15 }]}>Allow Push Notification</Text>
            </View>
            <View style={styles.toggleStyle}>
              <Switch
                trackColor={{ false: "#767577", true: color.primaryColor }}
                thumbColor={isEnabledBeacon ? color.white : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleBeacon}
                value={isEnabledBeacon}
              />
              <Text style={[styles.fontFam, { fontSize: 15 }]}>Allow Beacon Notification</Text>
            </View>
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>

        <BottomButton label={"Save"} onPress={save} />
        <Loading isLoadings={loading} />
      </View>
    </AndroidBackHandler>
  )
}

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.black50,
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing[2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
  fontFam: {
    fontFamily: "Helvetica",
  },
  textStyle: {
    paddingTop: 5,
    color: "#0366d6",
  },
  viewStyle: {
    marginTop: 5,
  },
  toggleStyle: {
    flexDirection: "row",
    paddingHorizontal: 10,
    alignItems: "center",
    paddingVertical: 10,
  },
})
