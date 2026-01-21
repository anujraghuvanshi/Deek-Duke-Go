import React from "react"
import {
  Animated,
  TouchableWithoutFeedback,
  FlatList,
  View,
  UIManager,
  LayoutAnimation,
} from "react-native"

class AccordionSubItem extends React.Component {
  state = {
    fadeAnim: new Animated.Value(0.3),
  }

  componentDidMount() {
    Animated.timing(this.state.fadeAnim, {
      toValue: 1,
      duration: 500,
    }).start()
  }

  render() {
    const { fadeAnim } = this.state
    return (
      <Animated.View
        style={{
          ...this.props.style,
          opacity: fadeAnim,
        }}
      >
        {this.props.children}
      </Animated.View>
    )
  }
}

class AccordionItem extends React.Component {
  render() {
    return (
      <View>
        <TouchableWithoutFeedback onPress={() => this.props.setSelected(this.props.index)}>
          <View>
            {this.props.renderHeader
              ? this.props.renderHeader(this.props.item, this.props.expanded)
              : null}
          </View>
        </TouchableWithoutFeedback>
        {this.props.item.expand ? (
          <AccordionSubItem>
            {this.props.renderContent &&
              this.props.renderContent(this.props.item, this.props.index)}
          </AccordionSubItem>
        ) : null}
      </View>
    )
  }
}

export default class AnimateList extends React.Component {
  constructor(props) {
    super(props)

    if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true)
    }

    this.animationConfig = {
      duration: 700,
      update: {
        type: "spring",
        springDamping: 0.7,
        property: "scaleXY",
      },
    }

    this.state = {
      selected: props.expanded,
      data: [],
    }
  }

  componentDidMount() {
    const { selectedArr, dataArray } = this.props
    let selectedTempArr = selectedArr.map(e => e.item.details.ID)
    this.props.dataArray.map(e => {
      if (selectedTempArr.includes(e.details.ID)) {
        e.expand = true
      } else {
        e.expand = false
      }
    })
    this.setState({ data: this.props.dataArray })
    LayoutAnimation.configureNext({
      ...this.animationConfig,
    })
  }

  setSelected(index) {
    const { data } = this.state
    let tempData = data
    tempData[index].expand = !tempData[index].expand
    this.setState({ data: tempData })
    LayoutAnimation.configureNext({
      ...this.animationConfig,
    })
  }

  render() {
    return (
      <FlatList
        bounces={false}
        data={this.state.data}
        extraData={this.props}
        style={this.props.style}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <AccordionItem
            key={index}
            item={item}
            expanded={this.state.selected === index}
            index={index}
            setSelected={i => this.setSelected(i)}
            headerStyle={this.props.headerStyle}
            contentStyle={this.props.contentStyle}
            renderHeader={this.props.renderHeader}
            renderContent={this.props.renderContent}
            icon={this.props.icon}
            iconStyle={this.props.iconStyle}
            expandedIcon={this.props.expandedIcon}
            expandedIconStyle={this.props.expandedIconStyle}
          />
        )}
        {...this.props}
      />
    )
  }
}
