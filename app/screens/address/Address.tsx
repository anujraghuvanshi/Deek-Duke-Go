import React, { useState, useEffect } from "react"
import { View, ViewStyle, TouchableOpacity, StyleSheet, Platform, Alert, TextInput } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Text, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import BottomButton from "../../components/button/BottomButton"
import { hasNotch } from "react-native-device-info"
import InputField from "../../components/text-field/InputField"
import { useSelector, useDispatch } from "react-redux"
import DateTimePicker from "@react-native-community/datetimepicker"
// import { Picker } from "@react-native-picker/picker"
// import ModalSelector from 'react-native-modal-selector' //FOR IOS
// import {
//   isAndroid, isIOS
// } from "react-device-detect";
// import ModalPicker from 'react-native-modal-picker'
// import { getDevice } from "react-native-device-info"


import {
  orderDetails,
  deleveryScreenDataSteps,
  deleteSelctedAddress,
  setSpecialInstruction,
  setSelectedInstruction,
  updateCart,
} from "../../redux/actions"
import { AlertHelper } from "../../components/alertHelper/AlertHelper"
import HeaderTop from "../../components/header/HeaderTop"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"
import moment from "moment"
import { useIsFocused } from "@react-navigation/native"
import Loading from "../../components/loading/Loading"
import _ from "lodash"
import RNPickerSelect from "react-native-picker-select" // FOR Android
import { fonts } from "../../theme/fonts"
import Instructions from "./Instructions"
import { storeOpeningTime, storeClosingTime } from "../../utils"
import PopUpModal from "../../components/PopUpModal"
let intervalId
export interface AddressProps extends NavigationInjectedProps<{}> { }

const Address: React.FunctionComponent<AddressProps> = props => {
  const dispatch = useDispatch()
  const address = useSelector(state => state.settings.addressTypes)
  const allAddress = useSelector(state => state.settings.userAddresses)
  const isLoading = useSelector(state => state.settings.isFetchingdata)
  const instructionArr = useSelector(state => state.settings.deliveryScreenDataSteps)
  const instruction = useSelector(state => state.settings.specialInstruction)
  const specialSetInstruction = useSelector(state => state.settings.selectedInstruction)
  const DisabledItems = useSelector(state => state.settings.DisabledItems)
  // console.log("Disabled items", DisabledItems)
  const cartItems = useSelector(state => state.cart.cartItems)
  const [date, setDate] = useState(new Date())
  const [mode, setMode] = useState("date")
  const [time, setTime] = useState(new Date())
  const [callInstructions, setCallInstructions] = useState(0)
  const [pickaddress, setpickaddress] = useState(
    Platform.OS == "android" ? (address[0] ? address[0] : "") : "",
  )
  const [selectedAddress, setSelectedAddress] = useState('')
  const isFocused = useIsFocused()
  const [mergedARR, setMergedArr] = useState([])
  const [show, setShow] = useState(false)
  const [selectedInstruction, setSelectedIns] = useState([])
  const [scheduleTime, setScheduleTime] = useState(true)
  const [changeTime, setChangeTime] = useState(false)
  const [isAlert, setAlert] = useState(false)
  const [isPopup, setPopup] = useState(false)
  const [popupMessage, setPopupMessage] = useState("")
  const [showPicker, setShowPicker] = useState(false)

  console.log("DEVICEINFO<><><><><><", Platform.OS === 'ios', props)
  // INSTRUCTION ARR

  useEffect(() => {
    let tempArr = []

    instructionArr.forEach(e => {
      specialSetInstruction.forEach(element => {
        if (e.ID == element.ID) {
          tempArr.push(element)
        }
      })
    })
    setSelectedIns(tempArr)
  }, [])

  // SET TIME
  // console.log("SELected ADDRESS<><><><>><<>><", selectedAddress)
  // console.log("TIME<>><><><><><<>><><><>", time,)

  // useEffect(() => {
  //   if (selectedAddress) {
  //     setTimeonFirstLoad()
  //     if (scheduleTime === false) {
  //       setTime(time)
  //     }
  //   }
  // }, [selectedAddress])
  useEffect(() => {
    if (selectedAddress) {
      intervalId = setInterval(() => {
        setTimeonFirstLoad()
      }, 1000);
      if (scheduleTime === false) {
        setTime(time)
      }
    }
    return () => clearInterval(intervalId);
  }, [selectedAddress]);

  const setTimeonFirstLoad = () => {
    let currentDate = new Date()
    // setSelectedAddress('')
    // setScheduleTime(true)
    // console.log("FIRST LOAD first>>>>>>>>>>")
    if (
      currentDate >= storeOpeningTime(selectedAddress.OpenHours) &&
      currentDate < storeClosingTime(selectedAddress.CloseHours)
    ) {
      console.log("FIRST LOAD IF condition>>>>>>>>>>")
      var dt = new Date()
      dt.setMinutes(dt.getMinutes() + Number(selectedAddress.DeliveryEta))
      setTime(dt)
      console.log("DT==== ==== ===", dt)
      setScheduleTime(false)
    } else {
      console.log("FIRST LOAD >>>>>>>>>>")
      setTime(time)
      setAlert(true)
    }
  }

  // GET ADDRESS API
  useEffect(() => {
    dispatch(deleveryScreenDataSteps())
  }, [isFocused])

  useEffect(() => {
    let merged = []

    let newestAddress = props && props.route && props.route.params && props.route.params.newAddress
    let latestData = {}
    if (newestAddress) {
      latestData = _.find(allAddress, function (o) {
        return o.ID == newestAddress
      })
      latestData &&
        merged.push({
          ...latestData,
        })
    }

    for (let i = 0; i < allAddress.length; i++) {
      merged.push({
        ...allAddress[i],
      })
    }

    merged = _.uniqBy(merged, function (o) {
      return o.ID
    })

    setMergedArr(merged)

    if (newestAddress) {
      latestData = _.find(allAddress, function (o) {
        return o.ID == newestAddress
      })

      setpickaddress(latestData || allAddress[0])
      setSelectedAddress(latestData || allAddress[0])
    } else {
      setpickaddress(allAddress[0])
      setSelectedAddress(allAddress[0])
    }
  }, [allAddress])

  //FOR ANDROID
  const onChange = (event, selectedValue) => {
    // clearInterval(intervalId)
    if (event.type == "dismissed") {
      setShow(false)
      setMode("date")
    } else {
      // clearInterval(intervalId)
      if (Platform.OS === "ios" && Platform.OS === undefined) {
        console.log("IF <><><><><>")
        const selectedTime = selectedValue || new Date()
        setTime(selectedTime)
        setDate(selectedValue)
      } else {
        console.log("else <><><><><>")

        setShow(Platform.OS === "ios" && Platform.OS === undefined)
        if (mode == "date") {
          console.log("IF Inside <><><><><>")
          const currentDate = selectedValue || new Date()
          setDate(currentDate)
          setMode("time")
          setShow(Platform.OS !== "ios" || Platform.OS === undefined) // to show time
        } else {
          console.log("Else inside <><><><><>")

          const selectedTime = selectedValue || new Date()
          setTime(selectedTime)
          setShow(Platform.OS === "ios" && Platform.OS === undefined) // to hide back the picker
          setMode("date") // defaulting to date for next open
        }
      }
      console.log("Outside else <><><><><>", changeTime)

      setScheduleTime(false)
      setChangeTime(true)
      setAlert(false)
    }
  }
  const showMode = currentMode => {
    setShow(true)
    setMode(currentMode)
  }
  const showDatePicker = () => {
    clearInterval(intervalId)
    showMode("date")
    // if (show) {
    //   setShow(false)
    //   // checkDeleiverTime()
    // }
  }


  // FOR IOS BUILD 
  // const onChange = (event, selectedValue) => {
  //   if (event.type == "dismissed") {
  //     setShow(false)
  //     setMode("date")
  //   } else {
  //     if (Platform.OS === "ios" || Platform.OS === undefined) {
  //       console.log("IF <><><><><>")
  //       const selectedTime = selectedValue || new Date()
  //       setTime(selectedTime)
  //       setDate(selectedValue)
  //     } else {
  //       console.log("else <><><><><>")

  //       setShow(Platform.OS === "ios" || Platform.OS === undefined)
  //       if (mode == "date") {
  //         console.log("IF Inside <><><><><>")
  //         const currentDate = selectedValue || new Date()
  //         setDate(currentDate)
  //         setMode("time")
  //         setShow(Platform.OS !== "ios" || Platform.OS === undefined) // to show time
  //       } else {
  //         console.log("Else inside <><><><><>")

  //         const selectedTime = selectedValue || new Date()
  //         setTime(selectedTime)
  //         setShow(Platform.OS === "ios" || Platform.OS === undefined) // to hide back the picker
  //         setMode("date") // defaulting to date for next open
  //       }
  //     }
  //     console.log("Outside else <><><><><>", changeTime)

  //     setScheduleTime(false)
  //     setChangeTime(true)
  //     setAlert(false)
  //   }
  // }

  // const showMode = currentMode => {
  //   setShow(true)
  //   setMode(currentMode)
  // }
  // const showDatePicker = () => {
  //   clearInterval(intervalId)
  //   showMode("datetime")
  //   if (show) {
  //     setShow(false)
  //     // checkDeleiverTime()
  //   }
  // }


  // THIS on chnage works on IOS ONLY.Because Platform is Undefined after make a first order.
  //SO I can make a different build using different codes 
  // const onChange = (event, selectedValue) => {
  //   const selectedTime = selectedValue || new Date()
  //   console.log("OUTSIDE ONCHANGE <><><><><><", event)
  //   setShow(true);
  //   setTime(selectedTime)
  //   setDate(selectedValue)
  // };

  // const showMode = (currentMode) => {
  //   // console.log("INSIDE SHOW MODE  <><><><><><", currentMode)
  //   setShow(true);
  //   setMode(currentMode);
  // };

  // const showDatePicker = () => {
  //   // console.log("INSIDE SHOW DATE PICKER <><><><><><", Platform.OS)
  //   // showMode(Platform.OS === 'android' ? 'date' : 'datetime');
  //   showMode('time');
  //   setShow(true)
  //   if (show) {
  //     setShow(false)
  //   }
  // };
  const next = () => {
    console.log("NEXT<><><><><>>")
    if (!selectedAddress) {
      console.log("NOT SELECTED ADDRESS IF CONITION<><><><><>>")
      AlertHelper.show("error", "Error", "Address not selected")
    } else {
      console.log("SELECTED ADDRESS ELSE CONDITION<><><><><>>")

      if (selectedAddress.DepartmentStatus === "active") {
        console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE<><><><><>>")
        if (checkDeleiverTime()) {
          console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME<><><><><>>")
          let addressIndex = DisabledItems.findIndex(e => e.AddressId == selectedAddress.ID)

          if (addressIndex !== -1) {
            console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX <><><><><>>")

            let itemIdArr = DisabledItems[addressIndex].ItemIDs
            let cartTempArr = [...cartItems]
            let outOfStockItems = []
            itemIdArr = itemIdArr.split(",")

            cartTempArr.forEach(item => {
              if (itemIdArr.includes(item.item.ID)) {
                console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN<><><><><>>")

                outOfStockItems.push(item.item.ItemName)
              }
            })

            outOfStockItems = _.uniq(outOfStockItems)

            if (cartTempArr.some(element => itemIdArr.includes(element.item.ID))) {
              console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK<><><><><>>", cartTempArr.some(element => itemIdArr.includes(element.item.ID)), outOfStockItems)
              Alert.alert(
                "Out of Stock Items",
                `${outOfStockItems.join(",")}`,
                [
                  {
                    text: "Cancel",
                    onPress: () => console.log("Cancel Pressed"),
                    style: "cancel",
                  },
                  {
                    text: "Remove & Continue",
                    onPress: () => {
                      let filterArr = cartTempArr.filter(
                        cartItem => !itemIdArr.includes(cartItem.item.ID),
                      )

                      dispatch(updateCart(filterArr))

                      if (filterArr.length) {
                        console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK NEXY TO NAVIGATE<><><><><>>")

                        navigateToNext()
                      } else {
                        console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK POP<><><><><>>")
                        props.navigation.pop(2)
                      }
                    },
                  },
                ],
                { cancelable: false },
              )
            } else {
              console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK NAVIGATE TO NEXT ELSE<><><><><>>")

              navigateToNext()
            }
          } else {
            console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK NAVIGATE TO NEXT ELSE OUTER<><><><><>>")

            navigateToNext()
          }
        }
      } else {
        console.log("SELECTED ADDRESS IF CONDITION STATUS ACTIVE then CHECK DEVILERY TIME ARRAY INDEX IF CONDITION AGAIN OUT OF STOCK NAVIGATE TO NEXT ELSE OUTER<><><><><>>")
        setPopup(true)
        setPopupMessage(
          `${selectedAddress.InactiveMessage}`,
        )
        // alert(_.get(selectedAddress, "InactiveMessage", "Sorry, cannot deliver to your location"))
      }
    }
  }

  const navigateToNext = () => {
    dispatch(
      orderDetails({
        selectedAddress,
        date: time,
        callInstructions,
        instruction,
        scheduleTime,
        changeTime,
      }),
    )
    props.navigation.navigate("Confirmation", { discount: props.route.params.Discount })
  }

  const checkDeleiverTime = () => {
    if (selectedAddress && selectedAddress.OpenHours && selectedAddress.CloseHours) {
      let selectTime = _.clone(time)
      let cloneTime = _.clone(time)
      let currentTime = new Date()
      // currentTime = new Date(currentTime.setHours(10)) // For testing
      // let phoneTime = new Date()

      // phoneTime.setMinutes(phoneTime.getMinutes())
      currentTime.setMinutes(currentTime.getMinutes() + Number(selectedAddress.DeliveryEta))

      let updatedOpeningTime = storeOpeningTime(selectedAddress.OpenHours, selectTime.setMinutes(0))

      updatedOpeningTime.setMinutes(updatedOpeningTime.getMinutes() + selectedAddress.DeliveryEta)

      let updatedClosingTime = storeClosingTime(
        selectedAddress.CloseHours,
        selectTime.setMinutes(0),
      )

      updatedClosingTime = new Date(
        new Date(updatedClosingTime).getTime() + Number(selectedAddress.DeliveryEta) * 60000  ,
      )
      let dt = new Date()
      dt.setMinutes(dt.getMinutes() + Number(selectedAddress.DeliveryEta))


      // console.log("isValid", isValid(updatedOpeningTime, updatedClosingTime))

      console.log(
        "time testing",
        cloneTime,
        updatedClosingTime,
        currentTime
        // updatedOpeningTime,
      )
      let ClosingTime = storeClosingTime(
        selectedAddress.CloseHours,
        selectTime.setMinutes(0),
      )

      if (
        moment(cloneTime).unix() >= moment(updatedOpeningTime).unix() &&
        moment(cloneTime).unix() <= moment(updatedClosingTime).unix()
      ) {
        console.log("FIRST IF AFTER USING NEXT", moment(cloneTime).unix() + Number(selectedAddress.DeliveryEta))
        // if (
        //   moment(cloneTime).isSameOrBefore(moment(updatedOpeningTime)) &&
        //   moment(cloneTime).isSameOrAfter(moment(updatedClosingTime))
        // )
        if (new Date(new Date(cloneTime).getTime() + Number(selectedAddress.DeliveryEta)) >= currentTime.setSeconds(0, 0)) {
          console.log("Step 1>>>>>>")
          return true
        }
        else {
          console.log("Step 2>>>>>>")
          if (cloneTime <= ClosingTime) {
            let dt = new Date()
            dt.setMinutes(dt.getMinutes() + Number(selectedAddress.DeliveryEta))
            setPopup(true)
            setPopupMessage(
              `Please choose a delivery time between ${moment(
                dt,
              ).format("h:mm a")} and ${moment(updatedClosingTime).format(
                "h:mm a",
              )}`,
            )
          }
          else {
            setPopup(true)
            setPopupMessage(
              `The branch is closed at your scheduled order time. The first scheduled order is at ${moment(
                updatedOpeningTime,
              ).format("h:mm a")}, and the last scheduled order is at ${moment(ClosingTime).format(
                "h:mm a",
              )}`,
            )
          }
          // showPopUp(dt, updatedClosingTime)

          return false
        }
      } else {
        if (isValid(updatedOpeningTime, updatedClosingTime)) {
          // if (moment(cloneTime).isSameOrBefore(updatedClosingTime)) {
          console.log("Step 5>>>>>>",)
          return true
        } else if (moment(cloneTime).format("HH:mm") > moment(updatedClosingTime).format("HH:mm")) {
          console.log("Step 3>>>>>>")

          showPopUp(updatedOpeningTime, updatedClosingTime)
          return false
        } else {
          console.log("Step 4>>>>>>")
          // setPopup(true)
          // setPopupMessage(
          //   `Please choose a delivery time between ${moment(
          //     dt,
          //   ).format("h:mm a")} and ${moment(updatedClosingTime).format(
          //     "h:mm a",
          //   )}`,
          // )

          showPopUp(updatedOpeningTime, updatedClosingTime)

          return false
        }
      }
    } else {
      console.log("Step END OF ELSE >>>>>>")

      return true
    }
  }

  const showPopUp = (openTime: any, closeTime: any) => {
    let storeOpenTime = storeOpeningTime(selectedAddress.OpenHours)

    setPopup(true)

    if (isAlert) {
      setPopupMessage(
        `sorry, we are closed now! We open at ${moment(storeOpenTime).format(
          "h:mm a",
        )}, and we can deliver your first scheduled order at ${moment(openTime).format(
          "h:mm a",
        )}.\n Please re-schedule your order.`,
      )
    } else {
      setPopupMessage(
        `The branch is closed at your scheduled order time. The first scheduled order is at ${moment(
          openTime,
        ).format("h:mm a")}, and the last scheduled order is at ${moment(closeTime).format(
          "h:mm a",
        )}`,
      )
    }
  }

  const handleChecked = item => {
    let tempARR = [...selectedInstruction]

    let index = tempARR.findIndex(e => e.ID == item.ID)
    if (index >= 0) {
      tempARR.splice(index, 1)
    } else {
      tempARR.push(item)
    }

    setSelectedIns(tempARR)
    dispatch(setSelectedInstruction(tempARR))
  }

  const clearOrderSchedule = () => {
    setTimeonFirstLoad()
    setChangeTime(false)
  }

  function to_hms_string(timearr) {
    var minutes = 60 + timearr[1]
    var hours = ""
    if (Math.abs(timearr[0]) < 10) {
      hours = "0"
    }
    hours = timearr[0] < 0 ? "-" + hours + Math.abs(timearr[0]) : hours + timearr[0]
    return hours + ":" + minutes
  }

  const isTimeBetween = function (startTime, endTime, serverTime) {
    let start = moment(startTime, "H:mm")
    let end = moment(endTime, "H:mm")
    let server = moment(serverTime, "H:mm")
    if (end < start) {
      return (
        (server >= start && server <= moment("23:59:59", "h:mm:ss")) ||
        (server >= moment("0:00:00", "h:mm:ss") && server <= end)
      )
    }
    return server >= start && server <= end
  }

  function isValid(open, end) {
    var start_time = `${open.getHours()}:${open.getMinutes()}`
    var end_time = `${end.getHours()}:${end.getMinutes()}`
    //We've got the two start times as an array of hours/minutes values.
    var dateObj = time
    // var dateObj = new Date() //I just feel dirty making multiple calls to new Date().etc
    var now = `${dateObj.getHours()}:${dateObj.getMinutes()}` //Gets the current Hours/Minutes
    // console.log("now>>", now)

    // console.log("hours rtime>>", start_time, end_time, now)

    return isTimeBetween(start_time, end_time, now)

    // if (end_time[0] < start_time[0] && now[0] < start_time[0]) {
    //   start_time[0] -= 24 //This is something I came up with because I do a lot of math.
    // } else if (start_time[0] > end_time[0]) {
    //   end_time[0] += 24
    // }

    // var start_string = to_hms_string(start_time) //the start string converted to a string format. Made comparisons easier.
    // var end_string = to_hms_string(end_time) //See Above
    // var now_string = to_hms_string(now) //Above
    // // console.log(start_string, now_string, end_string)
    // var status = start_string < now_string && now_string < end_string ? true : false

    // // console.log("status>>>", status)
    // return status
  }

  // console.log("selectedAddress", selectedAddress)

  // console.log("in between time ", isTimeBetween("11:00", "0:29", "0:40"))
  // console.log("VALUE RETURN", time)
  return (
    <View style={[FULL, { backgroundColor: color.black50 }]}>
      <Wallpaper />

      <HeaderTop
        onBackIconPress={() => {
          props.navigation.goBack(null)
        }}
        onRightIconPress={() => {
          props.navigation.navigate("Home")
        }}
        centerText={"ORDER"}
        showLeft={true}
        showCenter={true}
        showRightIcon={true}
        showLogoOnLeft={true}
      />

      <Loading isLoadings={isLoading} />

      <KeyboardAwareScrollView
      // style={{
      //   backgroundColor: "rgba(0,0,0,0.5)",
      // }}
      // contentContainerStyle={{ flexGrow: 1, paddingBottom: 45 }}
      // enableOnAndroid
      >
        <View>
          <View style={{ padding: 15 }}>
            <Text
              style={[
                style.fontFam,
                { color: color.primaryColor, fontFamily: "Montserrat-Medium", fontSize: 13 },
              ]}
            >
              Your order will be delivered at
            </Text>

            <View
              style={{
                borderBottomWidth: 0.5,
                borderBottomColor: color.gray,
                // backgroundColor: "red"
              }}
            >
              {/* {mergedARR && mergedARR.length > 0 ? (
                <ModalPicker
                  data={mergedARR.map(e => {
                    return { label: e.TypeName || "", value: e, key: e.TypeName }
                  })}
                  initValue="Select something yummy!"
                  onChange={value => {
                    // if (value) {
                    // setpickaddress(value)
                    setSelectedAddress(value)
                    // } 
                  }}>

                  <TextInput
                    style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, height: 30 }}
                    editable={false}
                    placeholder="Select something yummy!"
                    value={selectedAddress} />

                </ModalPicker>
              ) : null
              } */}

              {/* <ModalSelector
              data={mergedARR.map(e => {
                return { label: e.TypeName || "", key: e }
              })}
              initValue={selectedAddress.TypeName}
              onChange={(option)=>{setSelectedAddress(option.label)}}
              >
              <TextInput
                      style={{ padding: 10, height: 40 }}
                      editable={false}
                      placeholder={selectedAddress.TypeName}
                      placeholderTextColor={'#FFFFFF'}
                      value={selectedAddress} />
              </ModalSelector> */}

              {mergedARR && mergedARR.length > 0 ? (
                Platform.OS === "ios" || Platform.OS === undefined || Platform.OS === 'android' ? (
                  // <ModalSelector
                  //   data={mergedARR.map(e => {
                  //     console.log("MERGED ARR<><><><><><><><><", mergedARR)
                  //     return { label: e.TypeName, key: e.ID, value: e }
                  //   })}
                  //   initValue={selectedAddress.TypeName}
                  //   onChange={(value) => { setSelectedAddress(value.value) }}
                  //   cancelTextStyle={{ color: "#000" }}
                  //   cancelContainerStyle={{ backgroundColor: "#FFF" }}
                  //   optionContainerStyle={{ backgroundColor: "#FFF" }}
                  //   optionTextStyle={{ color: '#000' }}
                  //   backdropPressToClose={true}
                  // >
                  //   <TextInput
                  //     style={{ padding: 10, height: 40 }}
                  //     editable={false}
                  //     placeholder={selectedAddress.TypeName}
                  //     placeholderTextColor={'#FFFFFF'}
                  //     value={selectedAddress} />
                  // </ModalSelector>
                  <RNPickerSelect
                    value={selectedAddress}
                    onValueChange={value => {
                      if (value) {
                        setpickaddress(value)
                        setSelectedAddress(value)
                      } else {
                        alert("Please select valid data")
                      }
                    }}
                    items={mergedARR.map(e => {
                      return { label: e.TypeName || "", value: e }
                    })}
                    textInputProps={{ color: color.white }}
                  >
                    <TextInput
                      style={{ padding: 10, height: 40 }}
                      editable={false}
                      placeholder={selectedAddress.TypeName}
                      placeholderTextColor={'#FFFFFF'}
                      value={selectedAddress} />
                  </RNPickerSelect>
                ) : null
              ) : null}



            </View>

            <View
              style={[
                style.setAddressContainer,
                {
                  flexDirection: "row",
                  justifyContent: "space-between",
                },
              ]}
            >
              {mergedARR.length != 3 ? (
                <TouchableOpacity
                  onPress={() =>
                    props.navigation.navigate("AddAddress", {
                      selectedAddress: null,
                    })
                  }
                  style={style.setAddresses}
                >
                  <Text style={[style.fontFam, style.textColor]}>Add New</Text>
                </TouchableOpacity>
              ) : null}

              {mergedARR.length ? (
                <>
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate("AddAddress", {
                        selectedAddress,
                      })
                    }
                    style={style.setAddresses}
                  >
                    <Text style={[style.fontFam, style.textColor]}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      if (selectedAddress && Object.keys(selectedAddress).length) {
                        dispatch(deleteSelctedAddress(selectedAddress.ID))
                      } else {
                        alert("Please select address first")
                      }
                    }}
                    style={[style.setAddresses, { borderColor: color.error }]}
                  >
                    <Text style={[style.fontFam, { color: color.error }]}>Delete</Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>
          </View>
          {selectedAddress ? (
            <Text
              style={{
                paddingHorizontal: 10,
                marginBottom: 10,
                fontFamily: fonts.hLight,
                fontSize: 15,
              }}
            >{`${selectedAddress.CityName}, ${selectedAddress.Line1}, ${selectedAddress.Line2}, ${selectedAddress.AptNumber} ${selectedAddress.CompanyName}`}</Text>
          ) : null}
          <View style={{ backgroundColor: color.darkGray, padding: 15 }}>
            <View
              style={{
                width: "87%",
                padding: 2,
              }}
            >
              <Text
                style={[
                  style.fontFam,
                  {
                    fontSize: 12,
                    textDecorationLine: "underline",
                    fontFamily: "Montserrat-Medium",
                  },
                ]}
              >
                For future orders, please select a different date and time.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingTop: 0,
              }}
            >
              <Text
                style={[
                  style.fontFam,
                  style.textColor,
                  { fontWeight: "bold", marginRight: 10, fontFamily: "Montserrat-Medium" },
                ]}
              >
                Delivery time
              </Text>
              <Text style={[style.fontFam, { fontFamily: "Montserrat-Bold", fontSize: 13 }]}>
                {moment(time).format("dddd")} {moment(time).format("L")} at{" "}
                {moment(time).format("h:mm A")}
              </Text>
            </View>
          </View>
          {/* this portion DATE TIME PICKER is for ANDROID BUILD */}

          {show && (
            <DateTimePicker
              style={{ flex: 1 }}
              textColor={"#fff"}
              value={date}
              mode={mode}
              display="default"
              onChange={onChange}
              minimumDate={new Date()}
            />
          )}

          {/* this portion  DATE TIME PICKER is for IOS BUILD */}
          {/* {show && (
            <DateTimePicker
              style={{ flex: 1 }}
              textColor={"#fff"}
              value={date}
              mode={"datetime"}
              display='spinner'
              onChange={onChange}
              minimumDate={new Date()}
            />
          )} */}
          <View
            style={[
              style.setAddressContainer,
              { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 10 },
            ]}
          >
            {!scheduleTime && mergedARR.length ? (
              <TouchableOpacity
                onPress={clearOrderSchedule}
                style={[style.selectDateStyle, { borderColor: color.error, paddingHorizontal: 25 }]}
              >
                <Text style={[style.fontFam, style.textColor, { color: color.error }]}>Clear</Text>
              </TouchableOpacity>
            ) : (
                <View />
              )}

            <TouchableOpacity onPress={showDatePicker} style={style.selectDateStyle}>
              <Text style={[style.fontFam, style.textColor]}>
                {!show ? "Schedule my order" : "Select"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ padding: 3, backgroundColor: color.darkGray }}>
            <Text style={[style.fontFam, { paddingLeft: 10, fontFamily: fonts.mSemiBold }]}>
              INSTRUCTIONS
            </Text>
          </View>
          <View style={{ padding: 15 }}>
            <Instructions
              data={instructionArr}
              onChecked={handleChecked}
              selectedArr={selectedInstruction}
              onRadioButton={arr => {
                setSelectedIns(arr)
                dispatch(setSelectedInstruction(arr))
              }}
            />
          </View>

          <View style={{ padding: 3, backgroundColor: color.darkGray }}>
            <Text style={[style.fontFam, { paddingLeft: 10 }]}>ADD INSTRUCTIONS</Text>
          </View>

          <View style={style.emptyView}>

            <InputField
              onFocus={(focsed: boolean) => {
                setShow(false)
              }}
              multiline
              placeholderText={"Add a note"}
              labelColor={color.primaryColor}
              doNotShowLabel={true}
              textValue={instruction}
              onChangeText={chnage => {
                dispatch(setSpecialInstruction(chnage))
              }}
            />
            {/* <InputField
              onFocus={(focsed: boolean) => {
                setShow(false)
              }}
              placeholderText={"Add a note"}
              multiline
              labelColor={color.primaryColor}
              doNotShowLabel={true}
              textValue={instruction}
              onChangeText={chnage => {
                dispatch(setSpecialInstruction(chnage.replace(/[^a-zA-Z ]/g, "")))
              }}
            /> */}
          </View>
        </View>
        <View style={{ height: 30 }} />
      </KeyboardAwareScrollView>
      <BottomButton onPress={next} label={"NEXT"} />

      <PopUpModal
        isVisible={isPopup}
        message={popupMessage}
        onClose={() => {
          setPopup(false)
          setPopupMessage("")
        }}
      />
    </View>
  )
}
export default React.memo(Address)

const FULL: ViewStyle = { flex: 1 }

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 0],
    width: "100%",
    height: 60,
    backgroundColor: color.black,
  },
  setAddressContainer: {
    paddingHorizontal: 5,
    paddingVertical: 15,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  setAddresses: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    borderRadius: 3,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    width: "28%",
  },
  selectDateStyle: {
    borderColor: color.primaryColor,
    borderWidth: 1,
    borderRadius: 3,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  selectAddressContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: color.white,
    padding: 10,
    paddingBottom: 0,
    justifyContent: "space-between",
  },
  fontFam: { fontFamily: "Helvetica", fontSize: 14 },
  textColor: { color: color.primaryColor },
  nextContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: color.primaryColor,
    zIndex: 1,
    padding: 10,
    alignItems: "center",
  },
  emptyView: {
    padding: 10,
    paddingTop: 5,
  },
})
const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: "purple",
    borderRadius: 8,
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
})
