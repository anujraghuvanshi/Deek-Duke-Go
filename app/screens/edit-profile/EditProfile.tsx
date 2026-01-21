import React, { useState, useEffect } from "react"
import { View, ViewStyle, StyleSheet, TouchableOpacity, ImageBackground, Platform, SafeAreaView, DatePickerAndroid } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import { ScrollView } from "react-native-gesture-handler"
import { useSelector, useDispatch } from "react-redux"
import InputField from "../../components/text-field/InputField"
import Label from "../../components/label/Label"
import BottomButton from "../../components/button/BottomButton"
import { editCustomerDetail } from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import DateTimePicker from "@react-native-community/datetimepicker"
import GenderRadioBox from "../../components/radio/GenderRadioBox"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import ImagePicker from "react-native-image-picker"
import Instructions from "../address/Instructions"
import get from "lodash.get"
import getIcon from "../../components/utils/getIcon"
// import DateTimePickerModal from "react-native-modal-datetime-picker";


const notificarionArr = [
  { ID: 1, Title: "Allow Push Notification" },
  { ID: 2, Title: "Allow Beacon Notification" },
]

export interface EditProfileProps extends NavigationInjectedProps<{}> { }

export const EditProfile: React.FunctionComponent<EditProfileProps> = props => {
  const entireState = useSelector(state => state)
  const dispatch = useDispatch()
  //   var reqID = entireState.auth.userDetails.data.details
  // console.log("ReqID",reqID)
  function formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear()

    if (month.length < 2) month = "0" + month
    if (day.length < 2) day = "0" + day

    return [year, month, day].join("-")
  }
  const [firstName, setFirstName] = useState<string>()
  const [lastName, setLastName] = useState<string>()
  const [email, setEmail] = useState<string>()
  const [gender, setGender] = useState<string>()
  const [date, setDate] = useState(new Date())
  const [dob, setDob] = useState()
  const [erroMessage, setErroMessage] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [show, setShow] = useState(false)
  const [photo, setphoto] = useState<any>(getIcon("profileMale"))
  const [photoObj, setPhotoObj] = useState()
  const [selectedNotArr, setSelectedNotArr] = useState<any>([])
  const [mode, setMode] = useState('date');
  console.log("EDIT PROFLILE<><><><><><", Platform.select({
    ios: () => console.log("HELLO IOS"),
    android: () => console.log("HEllo ANDROID")
  }))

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
      if (response.didCancel) {
        console.log("User cancelled image picker")
      } else if (response.error) {
        console.log("ImagePicker Error: ", response.error)
      } else if (response.customButton) {
        console.log("User tapped custom button: ", response.customButton)
      } else {
        // console.log("response", response)
        const source = { uri: response.uri }
        setphoto(source)

        setPhotoObj(response)
      }
    })
  }
  const showIosDatePicker = () => {
    console.log("SHOW PICKER")
    setShow(true);
  };

  const hideDatePicker = () => {

    setShow(false);
  };
  const handleConfirm = (event, selectedDate) => {
    const currentDate = selectedDate || new Date(dob)
    setDob(Platform.OS === 'ios' && formatDate(currentDate))
    setDate(selectedDate || new Date(dob))
    setShow(Platform.OS === 'ios');
    // console.warn("A date has been picked: ", date);
    hideDatePicker();
  };




  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || new Date(dob);
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    setDob(formatDate(currentDate));
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };


  const save = () => {
    if (!firstName) {
      AlertHelper.show("error", "Error", "Please enter firstname")
      setErroMessage("First name is require")
    } else if (!lastName) {
      AlertHelper.show("error", "Error", "Please enter lastname")
      setErroMessage("Last name is require")
    } else if (!email) {
      AlertHelper.show("error", "Error", "Please enter Email")
      setErroMessage("Email is require")
    } else proceed()
  }
  const proceed = () => {
    setLoading(true)
    dispatch(
      editCustomerDetail({
        firstName,
        lastName,
        email,
        gender,
        dob,
        photo: photoObj,
        PushNotification: selectedNotArr.some(e => e.ID == 1) ? 1 : 0,
        BeaconNotification: selectedNotArr.some(e => e.ID == 2) ? 1 : 0,
      }),
    )
    setLoading(false)
    AlertHelper.show("success", "Success", "Profile Edit Sucessfuly")
    props.navigation.navigate("Home")
  }
  useEffect(() => {
    const { error, auth } = entireState
    if (Object.keys(error.hasError).length > 0) {
      setErroMessage(error.hasError.error)
      setLoading(false)
    }

    let tempArr = []

    if (auth.userDetails || auth.userDetails.details) {
      // console.log("USER DETAIL inside",auth.userDetails, "DATA OF USER inside:",auth.userDetails.data.details)

      let { details, data } = auth.userDetails

      let finalDetail = details ? details : data.details
      if (finalDetail) {
        if (!firstName) {
          setFirstName(finalDetail.FirstName)
        }
        if (!lastName) {
          setLastName(finalDetail.LastName)
        }
        if (!email) {
          setEmail(finalDetail.Email)
        }
        if (!gender) {
          const setGen = finalDetail.Gender === "male" ? 0 : 1
          setGender(setGen)
        }
        if (finalDetail.Photo) {
          const source = { uri: finalDetail.Photo }
          setphoto(source)
        }

        if (!dob) {
          setDob(finalDetail.BirthDate)

          setDate(
            finalDetail.BirthDate === "0000-00-00" ? new Date() : new Date(finalDetail.BirthDate),
          )
        }

        if (get(finalDetail, "PushNotification", "0") == 1) {
          tempArr.push({ ID: 1, Title: "Allow Push Notification" })
        }

        if (get(finalDetail, "BeaconNotification", "0") == 1) {
          tempArr.push({ ID: 2, Title: "Allow Beacon Notification" })
        }

        setSelectedNotArr(tempArr)
      }
    }
  }, [entireState])

  const handleChecked = item => {
    let tempARR = [...selectedNotArr]

    let index = tempARR.findIndex(e => e.ID == item.ID)
    if (index >= 0) {
      tempARR.splice(index, 1)
    } else {
      tempARR.push(item)
    }

    setSelectedNotArr(tempARR)
  }

  return (
    <View style={FULL}>
      <Wallpaper />

      <Header
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"PROFILE"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={styles.header}
        showMnuIcon
        titleStyle={{ fontSize: 27, marginRight: 40 }}
      />
      <ScrollView
        style={{ backgroundColor: color.blackHalf }}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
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
            >
              {/* <Image
                source={require("../../components/icon/icons/plus.png")}
                style={{ height: 50, width: 50 }}
              /> */}
            </ImageBackground>
          </TouchableOpacity>
          <Label label={"Upload Photo"} labelColor={color.primary} />
        </View>
        <View style={{ padding: 10 }}>
          <Label label={"First Name"} />
          <InputField
            viewStyle={styles.viewStyle}
            doNotShowLabel
            onChangeText={change => setFirstName(change)}
            textValue={firstName}
            maxLength={40}
          />
          <Label label={"Last Name"} />
          <InputField
            viewStyle={styles.viewStyle}
            doNotShowLabel
            onChangeText={change => setLastName(change)}
            textValue={lastName}
            maxLength={40}
          />
          <Label label={"Email"} />

          <InputField
            viewStyle={styles.viewStyle}
            doNotShowLabel
            onChangeText={change => setEmail(change)}
            textValue={email}
          // isEditable
          />

          <Label label={"Gender"} />
          <GenderRadioBox
            onPress={value => {
              setGender(value)
            }}
            selectedIndex={gender}
          />

          <Label label={"Date of Birth"} />

          <TouchableOpacity
            onPress={Platform.OS === 'android' ? showDatepicker : showIosDatePicker}
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderBottomColor: color.whiteHalf,
              // paddingBottom: Platform.OS === "ios" ? 0 : 60,
            }}
          >
            <Text>{dob}</Text>
          </TouchableOpacity>
          <View style={styles.checkContainer}>
            <Instructions
              data={notificarionArr}
              onChecked={handleChecked}
              selectedArr={selectedNotArr}
            />
          </View>
        </View>

      </ScrollView>
      {show ? (
        <SafeAreaView>
          {/* { Platform.OS === 'ios' &&
            <TouchableOpacity style={{ height: 20, width: "100%" }} onPress={() => setShow(false)} hitSlop={{ top: 20, bottom: 20, left: 50, right: 50 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 20, right: 0, position: 'absolute', height: 20 }}>Done</Text>
            </TouchableOpacity>} */}
          {Platform.OS === 'android' ? <DateTimePicker
            // textColor={"#fff"}
            value={date}
            // mode={"date"}
            display="default"
            onChange={onChange}
            maximumDate={new Date()}
          /> :
            <DateTimePicker
              textColor={"#FFFFFF"}
              value={date}
              // mode={"date"}
              display='spinner'
              onChange={onChange}
              maximumDate={new Date()}
            />}
          {/* // /> : <DateTimePickerModal */}

          {/* //     // isVisible={show}
          //     // mode="date"
          //     // onConfirm={handleConfirm}
          //     // onCancel={hideDatePicker}
          //     // date={date}
          //     // maximumDate={new Date()}
          //   />} */}


          {/* <DateTimePickerModal
            isVisible={show}
            mode="date"
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
            date={date}
            maximumDate={new Date()}
          /> */}
        </SafeAreaView>
      ) : null}
      <BottomButton label={"Save"} onPress={save} />
      <Loading isLoadings={loading} />
    </View>
  )
}

const FULL: ViewStyle = { flex: 1, backgroundColor: color.black50 }

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing[7],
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
  },
  checkContainer: {
    marginTop: 15,
  },
})
