import React, { useEffect, useMemo, useState } from "react"
import { View, StyleSheet, FlatList, TouchableOpacity, Image, Platform, ScrollView, Dimensions } from "react-native"
import { color, fonts, spacing } from "../../theme"
import { Text, Header } from "../../components"
import DeviceInfo from "react-native-device-info"
import { LoyalityInfo, loyaltyCorner } from "../../redux/actions"
import Loading from "../../components/loading/Loading"
import { useDispatch, useSelector } from "react-redux"
import Orientation from "react-native-orientation-locker"
import getIcon from "../../components/utils/getIcon"
import formatMoney from "../../utils/moneyFormat"
import get from "lodash.get"
import moment from "moment"
import { SafeAreaView } from "react-native-safe-area-context"
import { onCall } from "../../utils/index"
import Svg from "react-native-svg"
import { VictoryPie } from "victory-native";

const { width } = Dimensions.get("window")

let hasNotch = DeviceInfo.hasNotch()

const LoyalityCorner = ({ navigation, route }) => {
  const dispatch = useDispatch()
  const isLoadig = useSelector(state => state.loyality.isLoading)
  const loyalityInfo = useSelector(state => state.loyality.loyalityInfo)
  const loyalityDetail = useSelector(state => state.loyality.loyalityDetail)
  const loyaltyCornerDets = useSelector(state => state.loyality.loyaltyCornerDets)
  const orgThemes = useSelector(state => state.loyality.themes)

  console.log('-------->>>>>>> --- orgThemes', loyalityInfo, loyaltyCornerDets)
  const [totalOrgData, setTotalOrgData] = useState([])

  const [selectedMonth, setSelectedMonth] = useState({})

  const [chartData, setChartData] = useState([])

  useEffect(() => {

    if (loyalityInfo && loyalityInfo.length > 0) {
      
      setSelectedMonth(loyalityInfo[0])


      let orgData = {}

      loyalityInfo.forEach(info => {
        if(info && info.orgData.length > 0) {
          info.orgData.forEach(org => {
            if(orgData[org.orgName]) {
              orgData[org.orgName].MonthlyTier+= parseFloat(org.MonthlyTier)
            }else {
              orgData[org.orgName] = parseFloat(org.MonthlyTier)
            }
          })
        }
      })

      let orgDataArray = []

      for (const [title, amount] of Object.entries(orgData)) {
        orgDataArray.push({ title,amount })
      }

      setTotalOrgData(orgDataArray)

    }
    return () => { }
  }, [loyalityInfo])

  useMemo(() => {

    let chartData = []
    if (selectedMonth?.orgData?.length > 0) {
      chartData = selectedMonth?.orgData?.map(data => {
        return {
          x: `${parseInt(data?.MonthlyTier)} ${data.orgName}`,
          y: parseFloat(data.MonthlyTier),
          fill: orgThemes?.find(theme => data.orgName == theme.orgName).Color
        }
      })
    } else {
      chartData = [
        { x: '', y: 100, fill: "white", hidden: true }
      ]
    }

    setChartData(chartData);
    return () => { }
  }, [selectedMonth])

  const {
    FirstSoonExpiry,
    FirstSoonLabel = "",
    Level: {
      NextLevel: {
        LevelName,
        MaxCollection,
        MinCollection,
        PointsNeeded,
        UpgradeDate,
        LifeTimePoints,
      },
    },
  } = loyalityDetail
  var points = parseInt(loyaltyCornerDets?.Level?.NextLevel?.PointsNeeded, 10)
  var formatedPoints = points.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "")
  const renderSoonExpiry =
    loyaltyCornerDets?.FirstSoonExpiry && loyaltyCornerDets?.FirstSoonExpiry.length > 0
  const render4thRow = renderSoonExpiry

  useEffect(() => {
    dispatch(LoyalityInfo())
    dispatch(loyaltyCorner())
  }, [])


  const makePieChart = () => {
    return (
      <Svg width={300} height={300} viewBox="0 0 300 300">
        <View style={styles.graphTextCotainer}>
          <Text style={styles.graphText}>{selectedMonth.MonthName}</Text>
          <View style={styles.graphPoints}>
            <Text style={styles.graphText}>{selectedMonth.TotalMonthlyTier}</Text>
            <Image
              style={{ width: 20, height: 30, resizeMode: "contain", tintColor: "#fff", marginLeft: 5 }}
              source={require("../../components/staticImages/star.png")}
            />
          </View>
        </View>
        <VictoryPie
          standalone={false}
          width={300} height={300}
          innerRadius={85}
          data={chartData}
          style={{
            data: {
              fill: ({ datum }) => datum.fill,
            },
            labels: {
              fontWeight: 'bold',
              fontSize: 18,
              fontFamily: 'BrushUp',
              fill: ({ datum }) => datum.fill,
              display: ({ datum }) => datum.hidden ? 'none' : 'visible'
            }

          }}
        />
      </Svg>
    )
  }

  const renderMonth = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.dateContainer} onPress={() => setSelectedMonth(item)}>
        <Text style={[styles.circleText, { color: (selectedMonth.MonthShortName == item.MonthShortName && selectedMonth.Year == item.Year) ? color.primaryColor : color.white }]}>{item.MonthShortName}</Text>
        <Text style={[
          styles.circleText, 
          {fontSize: 12},
          { color: (selectedMonth.MonthShortName == item.MonthShortName && selectedMonth.Year == item.Year) ? color.primaryColor : color.white }
        ]}>
          {item.Year}
        </Text>
      </TouchableOpacity>
    )
  }

  console.log("loyalityInfo", loyalityInfo)

  const expireDateText = (expiryData, index, arr) => {
    const { ExpiryDate, ExpiryAmount } = expiryData
    console.log("LIST OF AMOUNTS === ==== ====", expiryData)
    var number = parseInt(ExpiryAmount, 10)
    var a = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "")
    return (
      <Text
        key={index}
        style={styles.smallText}
      >
        {formatMoney(a) + " LBP"} BY{" "}
        {
          moment(ExpiryDate)
            .format("MMM, D")
            .toUpperCase()
        }
      </Text>
    )
  }
  const upgradeDateTEXT = (expiryData, index, arr) => {
    // const { UpgradeDate } = expiryData
    // var number = parseInt(PointsNeeded, 10)
    // var a = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "")
    // const loyaltyc
    return (
      <Text style={{ fontSize: 13, fontFamily: "BrushUp", color: color.white }} key={index}>
        {/* {a + " Stars"} BY{" "} */}
        {moment(loyaltyCornerDets?.Level?.NextLevel?.UpgradeDate)
          .format("D MMM, YYYY")
          .toUpperCase()}{" "}
        {/* {index != arr.length - 1 && ", "} */}
      </Text>
    )
  }

  // console.log("FirstSoonExpiry",FirstSoonExpiry);

  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={styles.headerContainer}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => navigation.goBack()}
          style={styles.backContainer}
        >
          <Image style={[{ width: 20, height: 20 }]} source={getIcon("back")} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>LOYALTY CORNER</Text>
      </View> */}
      <Header
        rightText={'LOYALTY CORNER'}
        rightTextStyle={{ flex: 10 }}
        onLeftPress={() => {
          navigation.goBack()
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

      <ScrollView style={styles.pageContainer}>

        <View style={styles.separator} />

        <View style={{ height: 65, flexDirection: 'row' }}>
          <Text style={styles.userName}>
            {get(loyalityDetail, "FirstName")} {get(loyalityDetail, "LastName")}
          </Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.flatContainer}>
          <FlatList
            horizontal
            data={loyalityInfo}
            renderItem={renderMonth}
            keyExtractor={(_, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <View style={styles.chartContainer}>
          {chartData && makePieChart()}
        </View>
        
        {/*  <Text style={styles.starsGained}>
          {selectedMonth.TotalMonthlyTier} Stars Gained this month.
        </Text> */}

        <Loading isLoadings={isLoadig} />

        <View style={styles.cornerDataContainer}>
          <View style={styles.dataContainerTop}>
           
            <View style={[styles.dataContainerLeftTop]}>
              <Text style={styles.graphText}>{loyaltyCornerDets?.LevelName}</Text>
              
              <View style={{flexDirection: 'row'}}>
                <Text style={styles.graphText}>{loyaltyCornerDets?.TotalPoints ? loyaltyCornerDets?.TotalPoints : 0}</Text>
                <Image
                  style={{ width: 20, height: 30, resizeMode: "contain", tintColor: "#fff", marginLeft: 5 }}
                  source={require("../../components/staticImages/star.png")}
                />
              </View>

              <View style={styles.orgDataWrap}>
                {totalOrgData?.map((data, idx) => (
                  <Text style={[styles.orgButtonLabel, (idx % 2 == 0) ? {alignSelf: 'flex-start'}: {alignSelf: 'flex-end'}]}>
                    {`${data.title} ${data.amount}`}
                  </Text>
                ))}
              </View>

            </View>
            
            <View style={styles.dataContainerRightTop}>
              <Text style={styles.championMidText}>EXISTING REDEEMABLE AMOUNT</Text>
              <Text style={styles.championTopText}>{formatMoney(get(loyaltyCornerDets, "TotalAmounts"))} LBP</Text>
            </View>

          </View>
          
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={[styles.separator, {width:'46%', backgroundColor: color.whiteHalf}]} />
            <View style={[styles.separator, {width:'46%', backgroundColor: color.whiteHalf}]} />
          </View>

          <View style={styles.dataContainerBottom}>

            <View style={styles.dataContainerLeftBottom}>
              <Text style={styles.championTopText}>{formatedPoints} Stars</Text>
              <Text style={styles.championMidText}>
                LEFT TO {loyaltyCornerDets?.Level?.NextLevel?.LevelName}
              </Text>
              <Text style={[styles.championBottomTxt, {fontSize: 13}]}>NEEDED BY {upgradeDateTEXT()}</Text>
            </View>

            <View style={styles.dataContainerRightBottom}>
              <Text style={[styles.championBottomTxt, { marginTop: 5, color: color.primaryColor }]}>NEAR TO EXPIRE REDEEMABLE AMOUNTS</Text>
              <View style={{ flexDirection: 'column'}}>
                {loyaltyCornerDets?.FirstSoonExpiry?.slice(0, 3)?.map(expireDateText)}
              </View>
            </View>

          </View>
        </View>



        {/* {
          Object.keys(loyaltyCornerDets?.Level?.NextLevel).length > 0 &&

          <View style={styles.internalSections}>
            <Text style={styles.championTopText}>{formatedPoints} Stars</Text>
            <Text style={styles.championMidText}>
              LEFT TO {loyaltyCornerDets?.Level?.NextLevel?.LevelName}
            </Text>
            <Text style={styles.championBottomTxt}>NEEDED BY {upgradeDateTEXT()}</Text>
          </View>
        }

        <View style={styles.separator} />

        <View style={[styles.internalSections, { paddingBottom: 0 }]}>
          <Text style={styles.championTopText}>{formatMoney(get(loyaltyCornerDets, "TotalAmounts"))} LBP</Text>
          <Text style={styles.championMidText}>EXISTING REDEEMABLE AMOUNT</Text>
          <Text style={[styles.championBottomTxt, { marginTop: 5 }]}>NEAR TO EXPIRE REDEEMABLE AMOUNTS</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            {loyaltyCornerDets?.FirstSoonExpiry?.slice(0, 3)?.map(expireDateText)}
          </View>
        </View>

        <View style={styles.separator} /> */}

        <TouchableOpacity style={styles.boostBtn} onPress={() => navigation.navigate("BoostStar")} >
          <Text style={[styles.boostBtnText]}>Boost</Text>
          <Image
            style={{ width: 20, height: 30, resizeMode: "contain", tintColor: "#fff", marginLeft: 5 }}
            source={require("../../components/staticImages/star.png")}
          />
        </TouchableOpacity>

        {
          loyaltyCornerDets.LoyaltyHelp && loyaltyCornerDets.LoyaltyHelp.Mobile != null &&

          <TouchableOpacity
            style={styles.helplineContainer}
            hitSlop={{ top: 5, left: 10, bottom: 5, right: 10 }}
            activeOpacity={0.7}
            onPress={() => {
              onCall(loyaltyCornerDets.LoyaltyHelp.Mobile)
            }}
          >

            <Text style={styles.helpline}>
             {`${loyaltyCornerDets.LoyaltyHelp.Text}${loyaltyCornerDets.LoyaltyHelp.Mobile}`}
            </Text>
          </TouchableOpacity>
        }

        {/* <View style={styles.totalContainer}>
          <Text style={[styles.starText, { flex: 0.7 }]}>Total Stars</Text>
          <Image
            style={{
              width: 20,
              height: 20,
              resizeMode: "contain",
              tintColor: "#fff",
              alignItems: "center",
              margin: 5,
            }}
            source={require("../../components/staticImages/star.png")}
          />
          <Text style={[styles.starText, { flex: 1.3 }]}>{loyaltyCornerDets?.TotalPoints} Stars</Text>
        </View>
        <View style={{ height: 1, backgroundColor: color.black50 }} /> */}

        {/* <View style={[styles.totalContainer, { backgroundColor: color.primaryColor }]}>
          <Text style={[styles.starText, { color: color.white, flex: 0.7 }]}>
            {loyaltyCornerDets?.RenewStatusLabel}
          </Text>
          <Image
            style={{
              width: 20,
              height: 20,
              resizeMode: "contain",
              tintColor: "#fff",
              alignItems: "center",
              margin: 5,
            }}
            source={require("../../components/staticImages/star.png")}
          />
          <Text style={[styles.starText, { color: color.white, flex: 1.3 }]}>
            {loyaltyCornerDets?.Level?.NextLevel?.PointsNeeded?.split("-")} Stars Needed by{" "}
            {upgradeDateTEXT()}
          </Text>
        </View> */}
        {/* <View style={{ height: 1, backgroundColor: color.black50 }} /> */}

        {/* <View style={styles.totalContainer}>
          <Text style={[styles.starText, { flex: 0.7 }]}>{loyaltyCornerDets?.LifeTimeLabel}</Text>
          <Image
            style={{
              width: 20,
              height: 20,
              resizeMode: "contain",
              tintColor: "#fff",
              alignItems: "center",
              margin: 5,
            }}
            source={require("../../components/staticImages/star.png")}
          />
          <Text style={[styles.starText, { flex: 1.3 }]}>
            {loyaltyCornerDets?.LifeTimePoints} Stars
          </Text>
        </View>
         */}
        {/* 
          <View style={{ height: 1, backgroundColor: color.black50 }} />
          <View style={{ height: 1, backgroundColor: color.black50 }} /> 
        */}

        {/* {loyaltyCornerDets.FirstSoonExpiry?.length > 0 && (
          <View style={[styles.championContainer, { backgroundColor: color.primaryColor }]}>
            <Text style={[styles.starText, { flex: 0.7, color: "#fff" }]}>
              {String(FirstSoonLabel).toUpperCase()}
            </Text>
            <Image
              style={{
                width: 20,
                height: 20,
                resizeMode: "contain",
                tintColor: "#fff",
                alignItems: "center",
                marginLeft: -7,
                margin: 5,
              }}
              source={require("../../components/staticImages/star.png")}
            />
            <View style={[styles.starsSubviewStyle, { flex: 1.3 }]}>
              {loyaltyCornerDets?.FirstSoonExpiry?.map(expireDateText)}
              {[
                {
                  ExpiryAmount: "45900.00",
                  ExpiryDate: "2022-04-16 14:22:24",
                },
                {
                  ExpiryAmount: "45900.00",
                  ExpiryDate: "2022-04-16 14:22:24",
                },
                {
                  ExpiryAmount: "45900.00",
                  ExpiryDate: "2022-04-16 14:22:24",
                },
              ].map(expireDateText)}
            </View>
          </View>
        )} */}
      </ScrollView>
    </SafeAreaView>
  )
}

export default LoyalityCorner

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  pageContainer: {
    flex: 1,
    marginTop: 10,
    paddingHorizontal: 20
  },
  header: {
    width: "100%",
    height: 60,
    backgroundColor: color.black,
  },
  dateContainer: {
    marginHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  flatContainer: {
    marginTop: 15
  },
  totalContainer: {
    flexDirection: "row",
    // justifyContent: 'flex-start',
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 7,
    paddingLeft: hasNotch ? 40 : 5,
  },
  circleText: {
    fontSize: 23,
    fontFamily: "BrushUp",
  },
  starText: {
    fontSize: 22,
    fontFamily: "BrushUp",
    color: color.primaryColor,
  },
  dateText: {
    fontSize: 14,
    fontFamily: fonts.hLight,
    marginTop: 8,
    fontWeight: "400",
    color: color.black50,
  },
  championContainer: {
    flexDirection: "row",
    // justifyContent: "space-between",
    // paddingHorizontal: 22,
    // marginTop: 5,
    paddingVertical: 7,
    paddingLeft: hasNotch ? 40 : 5,
  },
  headerContainer: {
    flexDirection: "row",
    backgroundColor: "#000",
    height: "18%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  backContainer: {
    paddingRight: 10,
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    left: 10,
  },
  backText: {
    fontSize: 20,
    fontFamily: "BrushUp",
    color: color.primaryColor,
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "BrushUp",
    color: color.primaryColor,
    fontWeight: "bold",
  },
  absoluteContainer: {
    height: "100%",
    width: 150,
    backgroundColor: color.primaryColor,
    position: "absolute",
    borderRightWidth: 1,
    borderRightColor: "#fff",
  },
  startRowStyle: {
    height: 40,
    flexDirection: "row",
  },
  subContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  becomeHeadeTitleTextStyle: {
    fontSize: 25,
    fontFamily: "BrushUp",
    color: color.primaryColor,
  },
  starImageMinStyle: {
    marginTop: -5,
    width: 21,
    height: 21,
  },
  backTextStyle: {
    textAlign: "right",
    color: color.primaryColor,
    fontSize: 20,
    fontFamily: "BrushUp",
  },
  starsSubviewStyle: {
    flexDirection: "row",
  },
  separator: {
    height: 0.8,
    width: "100%",
    backgroundColor: color.white,
    alignSelf: "center",
    marginTop: 10,
  },
  userName: {
    fontSize: 32,
    fontFamily: "BrushUp",
    position: 'absolute',
    alignSelf: 'flex-end'
  },
  internalSections: {
    paddingVertical: 5
  },
  championTopText: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 27,
    fontFamily: "BrushUp",
    color: color.white,
    alignSelf: "center",
  },
  championMidText: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 15,
    fontFamily: "BrushUp",
    color: color.primaryColor,
    alignSelf: "center",
  },
  championBottomTxt: {
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 20,
    fontFamily: "BrushUp",
    color: "#fff",
    alignSelf: "center",
  },
  smallText: {
    fontSize: 13,
    fontFamily: "BrushUp",
  },
  boostBtn: {
    alignSelf: 'center',
    flexDirection: 'row',
    height: 40,
    width: "50%",
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.primaryColor,
    borderRadius: 8,
    marginTop: 20
  },
  boostBtnText: {
    fontSize: 19,
    fontFamily: "BrushUp",
  },
  helplineContainer: {
    alignSelf: 'center',
    marginTop: 7,
    marginBottom: 30
  },
  helpline: {
    textDecorationLine: 'underline',
    fontWeight: 'bold'
  },
  graphTextCotainer: {
    position: 'absolute',
    alignSelf: 'center',
    marginTop: '40%'
  },
  graphPoints: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  graphText: {
    fontSize: 22,
    fontFamily: 'BrushUp'
  },
  starsGained: {
    fontSize: 16,
    color: color.white,
    fontFamily: 'BrushUp',
    alignSelf: 'center'
  },
  chartContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  cornerDataContainer: {
    marginTop: 20
  },
  dataContainerTop: {
    flexDirection: "row",
    height: 125,
  },
  dataContainerBottom: {
    marginTop: 10,
    flexDirection: 'row',
    height: 125,
  },
  dataContainerLeftTop: {
    width: '50%',
    borderWidth: 1,
    borderRightColor: color.whiteHalf,
    justifyContent: "center",
    alignItems: 'center',
    marginRight: 10,
  },
  dataContainerLeftBottom: {
    width: '50%',
    borderWidth: 1,
    borderRightColor: color.whiteHalf,
    justifyContent: "center",
    alignItems: 'center',
  },
  dataContainerRightBottom: {
    width: '50%',
    justifyContent: "center",
    alignItems: 'center',
  },
  dataContainerRightTop: {
    width: '50%',
    justifyContent: "center",
    alignItems: 'center',
  },
  orgDataWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5
  },
  orgButtonLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: color.primaryColor,
    fontFamily: 'BrushUp',
    minWidth: "48%",     
  },
})
