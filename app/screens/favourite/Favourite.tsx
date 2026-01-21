import React, { useState, useEffect } from "react"
import { View, ViewStyle, StyleSheet, Platform, FlatList, RefreshControl, BackHandler } from "react-native"
import { NavigationInjectedProps } from "react-navigation"
import { Header, Wallpaper } from "../../components"
import { spacing, color } from "../../theme"
import FavouriteCard from "./FavouriteCard"
import EmptyCard from "../../components/empty/EmptyCard"
import { hasNotch } from "react-native-device-info"
import { useSelector, useDispatch } from "react-redux"
import { deFavItem, getItemFav, addFavItemToCart } from "../../redux/actions"
import Loading from "../../components/loading/Loading"

export interface FavouriteProps extends NavigationInjectedProps<{}> { }

export const Favourite: React.FunctionComponent<FavouriteProps> = props => {
  const dispatch = useDispatch()
  const isLoading = useSelector(state => state.menu.isFavLoad)
  const favItemData = useSelector(state => state.menu.favItemsWithData)

  const allMenuItems = useSelector(state => state.menu.menuItemByCategory)

  const [data, setData] = useState([])
  const [onRefresh, setOnRefresh] = useState(false)

  useEffect(() => {
    dispatch(getItemFav())
  }, [])

  const addToCart = (item, qty = 1) => {
    dispatch(addFavItemToCart({ item, qty }))
    props.navigation.navigate("CheckOut")
  }
  function handleBackButtonClick() {
    if (props.route.params.Id === "3") {
      props.navigation.navigate("Home");
      return true;
    }
  }
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButtonClick);
    };
  }, []);
  useEffect(() => {
    let data = []
    allMenuItems.forEach(element => {
      favItemData.forEach(e => {
        if (element.ID == e.item_id) {
          let obj = {
            item: { ...element },
            qty: 1,
            ...e,
          }
          if (e && e.item_data && e.item_data.modifiers) {
            obj.item["addOnItems"] = JSON.parse(e.item_data.modifiers)
          }

          data.push(obj)
        }
      })
    })

    setData(data)
  }, [favItemData])

  return (
    <View style={FULL}>
      <Wallpaper />
      <Header
        onLeftPress={() => {
          props.navigation.goBack()
        }}
        headerText={"Favorites"}
        showHeaderText={true}
        leftIcon={"bullet"}
        style={style.header}
        showMnuIcon={true}
        titleStyle={{ fontSize: 27, fontFamily: "BrushUp" }}
        onMenuPress={() => {
          props.navigation.openDrawer()
        }}
      />

      <Loading isLoadings={isLoading} />

      <FlatList
        style={{
          backgroundColor: color.blackHalf,
        }}
        refreshControl={
          <RefreshControl
            refreshing={onRefresh}
            onRefresh={() => {
              setOnRefresh(true)
              dispatch(getItemFav())
              setTimeout(() => {
                setOnRefresh(false)
              }, 1000)
            }}
          />
        }
        data={data}
        renderItem={({ item, index }) => (
          <FavouriteCard
            onDelete={() => dispatch(deFavItem({ id: item.id, item_id: item.item.ID }))}
            onAddToOrder={() => {
              let itemTmp = item.item
              if (item.item_data.modifiers) {
                itemTmp.addOnItems = [...JSON.parse(item.item_data.modifiers)]
              }

              addToCart(itemTmp)
            }}
            favouriteItem={item.item}
            itemModifier={item.item.addOnItems}
            key={index}
          />
        )}
        ListEmptyComponent={() => <EmptyCard message={"NO FAVOURITE"} />}
        keyExtractor={(_, index) => index.toString()}
      />
    </View>
  )
}

const FULL: ViewStyle = {
  flex: 1,
  backgroundColor: color.blackHalf,
}

const style = StyleSheet.create({
  header: {
    paddingTop: spacing[hasNotch && Platform.OS === "ios" ? 6 : 2],
    width: "100%",
    height: 80,
    backgroundColor: color.black,
  },
})
