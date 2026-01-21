import React, { useState, useEffect } from "react"
import { View, ImageBackground, TouchableOpacity } from "react-native"
import styles from "./styles"
import { Avatar } from "react-native-elements"
import { color } from "../../theme"
import { Header, Text } from "../../components"
import getIcon from "../../components/utils/getIcon"
import SpreadWord from "../../components/SpreadWord"
import { LoginManager, AccessToken, GraphRequest, GraphRequestManager } from "react-native-fbsdk"
import { getContacts } from "../../utils"
import ContactModal from "../../components/ContactModal"
import { useDispatch, useSelector } from "react-redux"
import { spreadWord, fbLogin, boostStars } from "../../redux/actions"
import { get } from "lodash"
import Loading from "../../components/loading/Loading"
import SuccessModal from "../../components/successModal/SuccessModal.js"
import CustomImage from "../../image/CustomImage"
import AsyncStorage from "@react-native-community/async-storage"

var arrayholder = []

const BoostStar = ({ navigation }) => {
  const dispatch = useDispatch()
  const isSpreadLoading = useSelector(state => state.loyality.isSpread)
  const isFbLoading = useSelector(state => state.loyality.isFbLoading)
  const boost_Stars = useSelector(state => state.loyality.boostStars)
  const opnSprdWrdMdl = useSelector(state => state.loyality.opnSprdWrdMdl)
  const spreadData = useSelector(state => state.loyality.spreadData)
  const opnfbCnnctMdl = useSelector(state => state.loyality.opnfbCnnctMdl)
  const fbData = useSelector(state => state.loyality.fbData)
  const [isSpreadWord, setWord] = useState(false)
  const [isVisible, setVisible] = useState(false)
  const [userContacts, setContacts] = useState([])

  useEffect(() => {
    dispatch(boostStars())
    getContacts().then(res => {
      setContacts(res)
      arrayholder = res
    })
  }, [])

  const onSearchContact = text => {
    const newData = arrayholder.filter(item => {
      const itemData = item.displayName
        ? `${item.displayName.toUpperCase()}`
        : `${item.givenName.toUpperCase()}`
      const textData = text.toUpperCase()
      return itemData?.includes(textData)
    })

    setContacts(newData)
  }

  const onContactSelect = data => {
    dispatch(
      spreadWord({
        FriendMobile: get(data, "phoneNumbers[0].number", "")
          .replace(/[+.#-]/g, "")
          .split(" ")
          .join(""),
      }),
    )
  }

  /**
   * It will initially check if status if FB Login is set and already loggedin
   * Then it will return the action and will not proceed further.
   */
  const onFbLogin = async() => {

    const isAlreadyLoggedIn = await AsyncStorage.getItem('isFBLoggedIn')
    if(isAlreadyLoggedIn == 'true') return

    LoginManager.logInWithPermissions(["public_profile", "email"]).then(
      function(result) {
        console.log("resule>>>>>>", result)
        if (result.isCancelled) {
          console.log("Login cancelled")
        } else {
          console.log("Login success with permissions: " + result.grantedPermissions.toString())
          AccessToken.getCurrentAccessToken().then(data => {
            console.log(55, data)
            const { accessToken } = data
            const infoRequest = new GraphRequest(
              "/me?fields=first_name,last_name,email,picture",
              null,
              _responseInfoCallback,
            )
            // Start the graph request.
            new GraphRequestManager().addRequest(infoRequest).start()
          })
        }
      },
      function(error) {
        console.log("Login fail with error: " + error)
      },
    )
  }

  const _responseInfoCallback = (error, result) => {
    if (error) {
      // alert("Error fetching data: " + error.toString())
    } else {
      console.log("resulr>>>", result)
      dispatch(
        fbLogin({
          FirstName: result.first_name,
          LastName: result.last_name,
          FaceBookId: result.id,
          Email: result.email,
        }),
      )
      // alert("Result Name: " + result.name)
    }
  }

  return (
    <View style={styles.container}>
      <Header
        onLeftPress={() => {
          navigation.goBack()
        }}
        headerText={"Boost Your Stars"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={styles.header}
        showBackIcon
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
      />

      {opnSprdWrdMdl && (
        <SuccessModal
          isVisible={opnSprdWrdMdl}
          statusMessage={spreadData?.status === true ? "Success" : `UH-OH`}
          message={spreadData?.status === true ? `Success` :  spreadData?.message ? spreadData?.message : `Something went wrong try again`}
        />
      )}
      {opnfbCnnctMdl && (
        <SuccessModal
          isVisible={opnfbCnnctMdl}
          statusMessage={fbData?.status === true ? "Success" : `UH-OH`}
          message={fbData?.status === true ? `Success` : `Something went wrong try again`}
        />
      )}
      <View
        style={{ height: "100%", width: "100%", backgroundColor: color.primaryColor, marginTop: 5 }}
      >
        <View style={styles.innerContainer}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setWord(true)}
            style={[styles.backImageContainer]}
          >
            <CustomImage
              resizeMode={"cover"}
              source={{
                uri: get(boost_Stars, "[0].Url", "") ,
              }}
              style={styles.backIcon}
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>{get(boost_Stars, "[0].Title", "")}</Text>
              <Text style={styles.desc}>{get(boost_Stars, "[0].SubTitle", "")}</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity
            activeOpacity={1}
            style={styles.backImageContainer}
            onPress={() => navigation.navigate("SpinWheel")}
          >
            <CustomImage
              resizeMode={"cover"}
              source={{
                uri: get(boost_Stars, "[1].Url", "") ,
              }}
              style={styles.backIcon}
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>{get(boost_Stars, "[1].Title", "")}</Text>
              <Text style={styles.desc}>{get(boost_Stars, "[1].SubTitle", "")}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={1} style={styles.backImageContainer} onPress={onFbLogin}>

            <CustomImage
              resizeMode={"cover"}
              source={{
                uri: get(boost_Stars, "[2].Url", "") ,
              }}
              style={styles.backIcon}
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>{get(boost_Stars, "[2].Title", "")}</Text>
              <Text style={styles.desc}>{get(boost_Stars, "[2].SubTitle", "")}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <Loading isLoadings={isSpreadLoading} />
      <Loading isLoadings={isFbLoading} />

      {isSpreadWord && (
        <SpreadWord
          title={get(boost_Stars, "[0].Title", "")}
          subTitle={get(boost_Stars, "[0].SubTitle", "")}
          details={get(boost_Stars, "[0].Details", "")}
          moreInfo={get(boost_Stars, "[0].MoreInfo", "")}
          isVisible={isSpreadWord}
          onClose={() => setWord(false)}
          onContinue={() => setVisible(true)}
        />
      )}
      {isVisible && (
        <ContactModal
          isVisible={isVisible}
          data={userContacts}
          onClose={() => {
            setVisible(false)
            setContacts(arrayholder)
          }}
          onContact={onContactSelect}
          onChangeText={onSearchContact}
        />
      )}
    </View>
  )
}

export default BoostStar
