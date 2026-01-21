import React, { Component } from "react"
import { Text, View, FlatList, StyleSheet, TouchableOpacity } from "react-native"
import TabItem from "./TabItem"

const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "First Item",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "Second Item",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "Third Item",
  },
  {
    id: "sd58694a0f-3da1-471f-bd96-145571e29d72",
    title: "Third Item",
  },
  {
    id: "586sa94a0f-3da1-471f-bd96-145571e29d72",
    title: "Third Item",
  },
]

export default class AScrollTab extends Component {
  constructor(props) {
    super(props)

    this.state = {
      isActive: false,
    }
  }

  render() {
    //@ts-ignore
    const { isActive } = this.state
    return (
      <View>
        <FlatList
          horizontal={true}
          data={DATA}
          renderItem={({ item }) => (
            <TabItem
              onClick={() => {
                this.setState({ isActive: !isActive })
                console.log("item", item)
              }}
              isActive={isActive}
              title={item.title}
            >
              {[1, 2, 4, 5].map((val, ind) => {
                return (
                  <Text key={ind} style={styles.item}>
                    das
                  </Text>
                )
              })}
            </TabItem>
          )}
          keyExtractor={item => item.id}
        />
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: Constants.statusBarHeight,
  },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 6,
  },
  title: {
    fontSize: 16,
  },
})
