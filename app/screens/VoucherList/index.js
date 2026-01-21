import React, { useEffect, useState } from 'react';
import {
	View,
	StyleSheet,
	SafeAreaView,
	Text,
	FlatList,
	Image,
	ImageBackground
} from 'react-native';

// Component
import { Header, Wallpaper } from "../../components"
import Loading from "../../components/loading/Loading"
import getIcon from "../../components/utils/getIcon"
import EmptyCard from "../../components/empty/EmptyCard"

// Redux
import { useDispatch, useSelector } from "react-redux"
import {
	voucherList,
} from "../../redux/actions"

//   Theme
import { Container, Content, Tabs, Tab } from 'native-base';
import { color, spacing } from "../../theme"
import { colors } from 'react-native-elements';

// Helpers
import formatMoney from "../../utils/moneyFormat"

const VouchersListing = (
	{navigation}
) => {
	
	const dispatch = useDispatch()

	const isVoucherLoading = useSelector(state => state.loyality.isVoucherLoading)
	const vouchers = useSelector(state => state.loyality.voucherList)
	const [activeTabIndex, setactiveTabIndex] = useState(0)

	const [voucherStatus, setVoucherStatus] = useState(["EARNED", "REDEEMED", "EXPIRED"]) 

	useEffect(() => {
		
		if(vouchers && vouchers != null) {
			const statuses = Object.values(vouchers.data.statuses)
			setVoucherStatus(statuses)
		}

	}, [vouchers])

	useEffect(() => {
		dispatch(voucherList())
	}, [])

	const renderItem = ({ item }) => {
		return (
			<>
				<View style={styles.item}>
					<View style={{flex: 4}}>
						<View style={{ height: 50, width: 120, alignItems: 'center' }}>
							<ImageBackground
								resizeMode={"contain"}
								style={{ width: "100%", height: "100%" }}
								// source={{uri: 'https://cdn.nimbusthemes.com/2017/09/09233338/Free-Nature-Backgrounds-Sunset-by-Pixabay.jpg'}}
								source={{uri: vouchers?.data?.icon}}
							>
								<View style={styles.voucherImg}>
									<Text style={styles.voucherImgText}>
										{`${formatMoney(item.value)} ${item.currency}`}
									</Text>
									<Text style={styles.voucherImgText}>
										Voucher
									</Text>
								</View>
							</ImageBackground>
							<View
								style={{
									justifyContent: "center",
									alignItems: "center",
								}}
							>
								<Text numberOfLines={1} style={styles.coupen}>
									{item.Coupon}
								</Text>
							</View>
						</View>
						<Text style={styles.voucherNumber}>{item.voucherNo}</Text>
					</View>
					<View style={styles.itemInfo}>
						<Text style={[styles.infoText, {fontSize: 24, paddingBottom: 5}]}>
							{item.title}
						</Text>
						<Text style={[styles.infoText, {color: color.white, paddingVertical: 3}]}>
							{`Voucher for ${formatMoney(item.value)} ${item.currency}` }
						</Text>
						{
							item.expiryDate && activeTabIndex == 2 &&
							<Text style={[styles.infoText, {color: color.white}]}>
								{`Expired on ${item.expiryDate}`}
							</Text>
						}
					</View>
				</View>
				<View style={styles.divider}></View>
			</>
		)
	};


	const renderVoucherList = (index) => {
		let data = []


		if(vouchers && vouchers.data && vouchers.data.vouchers) {
			data = vouchers.data.vouchers[voucherStatus[index].toLowerCase()]
		}

		console.log('data - - - -', data)
		console.log('data - - - -', data & !data.length)

		if(data.length > 0) {
			return (
				<FlatList
					style={styles.listContainer}
					data={data || []}
					renderItem={renderItem}
					extraData={activeTabIndex}
					keyExtractor={(item, index) => index.toString()}
				/>
			)
			
		}

		return (
			<EmptyCard message={"No Vouchers"} />
		)
		
	}


	return (
		<SafeAreaView style={styles.container}>
			<Wallpaper />
			<Header
				onLeftPress={() => {
					navigation.goBack()
				}}
				headerText={"My Vouchers"}
				showHeaderText={true}
				leftIcon={"bullet"}
				style={styles.header}
				titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
				showMnuIcon={true}
				onMenuPress={() => {
					navigation.openDrawer()
				}}
			/>
			
			<Loading isLoadings={isVoucherLoading} />

			<Container style={{backgroundColor: 'transparent'}}>
                <Content>
                    <Tabs 
						tabBarUnderlineStyle = {{backgroundColor: color.primaryColor}}
						onChangeTab={({i}) => setactiveTabIndex(i)}
					>
					{voucherStatus.map((tabName, index) => 
						<Tab 
							backgroundColor={'transparent'}
							style={{
								backgroundColor: 'transparent'
							}}
							key={index.toString()}
							activeTextStyle={styles.tabActive} 
							activeTabStyle={styles.activeTabStyle} 
							textStyle={styles.tabText}
							tabStyle={styles.tabStyle} 
							heading={tabName.toUpperCase()}
							
						>
							{renderVoucherList(index)}
						</Tab>
					)}
                        
                    </Tabs>
                </Content>
            </Container>

		</SafeAreaView>
	)
}

export default VouchersListing


const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: color.black,
	},
	header: {
		width: "100%",
		height: 60,
		backgroundColor: color.black,
	},
	tabStyle: {
		backgroundColor: color.black
	},
	tabText: {
		color: color.white,
		fontFamily: 'BrushUp',
		fontSize: 18
	},
	tabActive: {
		color: color.primaryColor,
		fontFamily: 'BrushUp',
		fontSize: 18
	},
	activeTabStyle: {
		backgroundColor: color.black
	},
	item: {
		padding: 20,
		flex: 1,
		flexDirection: 'row',
		backgroundColor: 'transparent',
	},
	itemInfo: {
		flex: 8, 
		marginLeft: 20, 
		flexDirection: 'column',
		justifyContent: 'center'
	},
	infoText: {
		fontFamily: 'BrushUp',
		color: color.primaryColor
	},
	divider: {
		width: '95%',
		alignSelf: 'center',
		height: 1.5,
		marginLeft : 20,
		backgroundColor: color.gray
	},
	coupen:{ 
		fontSize: 16, 
		paddingTop: 6, 
		color: colors.white,
		textAlign:'center'
	},
	voucherNumber: {
		color: color.white,
		fontSize: 12,
		marginTop: 4,
		alignSelf: "center"
	},
	voucherImg: {
		justifyContent: 'center', //Centered vertically
		alignItems: 'center', // Centered horizontally
		flex:1,
	},
	voucherImgText: {
		fontFamily: 'BrushUp'
	}
})