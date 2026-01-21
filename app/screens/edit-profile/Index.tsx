import React, { useEffect, useState } from "react"
import { View, ViewStyle, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { spacing, color } from "../../theme"
import { Header, Text } from "../../components"
import getIcon from "../../components/utils/getIcon"
import { useSelector } from "react-redux"
import { type } from "ramda"

export interface EditProfileProps extends NavigationInjectedProps<{}> { }

export const Edit: React.FunctionComponent<EditProfileProps> = props => {
  const entireState = useSelector(state => state)
  const [fullname, setfullname] = useState<string>()
  const [phone, setPhone] = useState()
  const [email, setEmail] = useState()
  const [photo, setPhoto] = useState()
  const [erroMessage, setErroMessage] = useState<string>()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const { error, auth } = entireState
    console.log("AUTH",auth)
    if (Object.keys(error.hasError).length > 0) {
      setErroMessage(error.hasError.error)
      setLoading(false)
    }

    if (typeof auth.userProfile!=="undefined"){
      // console.log("USER DETAIL",auth.userDetails, "DATA OF USER:",auth.userDetails.data.details)
      let { userProfile } = auth

      let finalDetail = userProfile

      if (finalDetail) {
        if (!fullname) {
          setfullname(finalDetail.FirstName + " " + finalDetail.LastName)
        }
        if (!phone) {
          setPhone(finalDetail.FullMobile)
        }
        if (!email) {
          setEmail(finalDetail.Email)
        }

        // if (!photo) {
        const source = { uri: finalDetail.Photo }
        setPhoto(source)
        // }
      }
    }
  }, [entireState])

  return (
    <View style={FULL}>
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
      <ScrollView>
        <View style={{ flex: 1, alignItems: "flex-end", paddingHorizontal: 10 }}>
          <TouchableOpacity
            onPress={() => props.navigation.navigate("Edit")}
            style={[styles.buttonStyle, { paddingHorizontal: 5 }]}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.avtarContainer}>
          <Image style={styles.avtarImage} source={photo || getIcon("profileMale")} />
          <Text style={[styles.fontBrush, { fontSize: 30, color: color.white, marginTop: 10 }]}>
            {fullname}
          </Text>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.viewData}>
            <Image style={styles.logoPhone} source={getIcon("contactUs")} />
            <Text style={[styles.fontFam, styles.label]}>{phone}</Text>
          </View>
          <View style={styles.viewData}>
            <Image style={styles.logoMail} source={getIcon("mail")} />
            <Text style={[styles.fontFam, styles.label]}>{email}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

const FULL: ViewStyle = { flex: 1, backgroundColor: color.black }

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
  fontBrush: {
    fontFamily: "BrushUp",
  },
  buttonStyle: {
    width: 150,
    height: 35,
    borderColor: color.primaryColor,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: color.primaryColor,
    paddingHorizontal: 20,
  },
  avtarContainer: {
    marginTop: 10,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  avtarImage: {
    borderWidth: 2,
    borderRadius: 100,
    height: 150,
    width: 150,
    backgroundColor: "gray",
  },
  viewData: {
    flexDirection: "row",
    marginTop: 20,
    alignItems: "center",
  },
  label: {
    color: color.white,
    marginLeft: 20,
  },
  logoPhone: {
    height: 30,
    width: 30,
  },
  logoMail: {
    height: 25,
    width: 35,
  },
  logoBadge: {
    height: 100,
    width: 110,
  },
})
