import { Platform, Linking, PermissionsAndroid, Share, Alert } from "react-native"
import Contacts from "react-native-contacts"
import moment from "moment"
import { AppEventsLogger } from "react-native-fbsdk"
import { check, PERMISSIONS, request, RESULTS, openSettings } from "react-native-permissions"
const _settings = () => {
  openSettings().catch(() => console.warn('cannot open settings'));
}
export const onCall = phoneNumber => {
  let number = ""
  if (Platform.OS === "android") {
    number = `tel:${phoneNumber}`
  } else {
    number = `telprompt:${phoneNumber}`
  }

  return Linking.openURL(number)
}

export const ValidateEmail = mail => {
  if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
    return true
  }
  //   alert("You have entered an invalid email address!")
  return false
}

export const timeZone = (selectedTime, eta) => {
  return moment(new Date(moment(selectedTime, "HH:mm a")))
    .add(eta || 0, "minutes")
    .format("h:mm A")
}

export const storeOpeningTime = (time, date) => {
  let openHour = date ? new Date(date) : new Date()
  if (time) {
    openHour.setHours(time.split(":")[0], time.split(":")[1])
    return openHour
  }
}

export const storeClosingTime = (time, date) => {
  let closingHour = date ? new Date(date) : new Date()

  if (time) {
    closingHour.setHours(time.split(":")[0], time.split(":")[1])
    return closingHour
  }
}

export const getNextHighestIndex = (arr, number) => {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] > number) {
      return arr[i]
    }
  }
}

export const getContacts = () => {
  try {
    return new Promise((resolve, reject) => {
      if (Platform.OS === "android") {
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS, {
          title: "Contacts",
          message: "This app would like to view your contacts.",
        }).then(andoidContactPermission => {
          console.log("andoidContactPermission", andoidContactPermission)

          if (andoidContactPermission === PermissionsAndroid.RESULTS.GRANTED) {
            Contacts.getAll((err, contacts) => {
              if (err === "denied") {
                // error
                console.log("errrrr", err)
              } else {
                // console.log("contacts>>", contacts)
                const contactsList = contacts.sort((a, b) => {

                  const contactA = a.displayName ? a.displayName : a.givenName
                  const contactB = b.displayName ? b.displayName : b.givenName

                  return contactA.toLowerCase().localeCompare(contactB.toLowerCase())
                });

                // contacts returned in Array
                resolve(contactsList)
              }
            })
          } else {
            Alert.alert(
              "Permission Enable",
              "Contacts Permission is Blocked. You can enable Settings > Deek Duke Go > Permissions > Toggle Contacts",
              [
                { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                { text: 'Open Settings', onPress: () => _settings() },
              ],
              { cancelable: false }
            )
            console.log("Contacts permission denied")

          }
        })
      } else {
        request(PERMISSIONS.IOS.CONTACTS)
          .then(result => {
            switch (result) {
              case RESULTS.UNAVAILABLE:
                console.log("This feature is not available (on this device / in this context)")
                break
              case RESULTS.DENIED:
                console.log("The permission has not been requested / is denied but requestable")
                break
              case RESULTS.GRANTED:
                Contacts.getAll((err, contacts) => {
                  // console.log("contacts>>", c  ontacts)

                  const contactsList = contacts.sort((a, b) => {

                    const contactA = a.displayName ? a.displayName : a.givenName
                    const contactB = b.displayName ? b.displayName : b.givenName
  
                    return contactA.toLowerCase().localeCompare(contactB.toLowerCase())
                  });
  
                  // contacts returned in Array
                  resolve(contactsList)

                  // resolve(contacts)

                  if (err) {
                    throw err
                  }
                  // contacts returned
                })
                break
              case RESULTS.BLOCKED:
                Alert.alert(
                  "",
                  "Contacts Permission is Blocked. You can enable Settings > Deek Duke Go > Permissions > Toggle Contacts",
                  [
                    { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                    { text: 'Open Settings', onPress: () => _settings() },
                  ],
                  { cancelable: false }
                )
                // console.log("The permission is denied and not requestable anymore")
                break
            }
          })
          .catch(error => {
            // …
          })
      }
    })
  } catch (error) {
    console.log("in catch errore", error)
  }
}

export const shareAppLink = async (url, text) => {
  // const url = Platform.OS === "android" ? "shorturl.at/lwISV" : "shorturl.at/hilpF"
  try {
    const result = await Share.share({
      message: `${text}: ${url}`,
      url,
    })
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // shared with activity type of result.activityType
      } else {
        // shared
      }
    } else if (result.action === Share.dismissedAction) {
      // dismissed
    }
  } catch (error) {
    // alert(error.message)
  }
}

export const analyticEvents = eventName => {
  // console.log("eventn name", eventName)
  AppEventsLogger.logEvent(eventName)
}
