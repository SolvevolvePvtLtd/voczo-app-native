import React from "react";
import * as Font from "expo-font";

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
} from "react-native";

import FoodColoredIcon from "../../../assets/icons/foodColored.svg";
import GroceriesColoredIcon from "../../../assets/icons/groceriesColored.svg";
import OrdersColoredIcon from "../../../assets/icons/ordersColored.svg";
import FoodIcon from "../../../assets/icons/food.svg";
import GroceriesIcon from "../../../assets/icons/groceries.svg";
import OrdersIcon from "../../../assets/icons/orders.svg";

export default class BottomNavigation extends React.Component {
  state = {
    currentPage: 0,
    screenWidth: Dimensions.get("window").width,
    shiftViewMargin: new Animated.Value(0),
  };

  setCurrentPage(page) {
    this.animateShiftBar(page);
    this.setState({ currentPage: page });
  }

  animateShiftBar(page) {
    switch (page) {
      case 0:
        Animated.timing(this.state.shiftViewMargin, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
          easing: Easing.elastic(1),
        }).start();
        break;
      case 1:
        Animated.timing(this.state.shiftViewMargin, {
          toValue: this.state.screenWidth / 3,
          duration: 300,
          useNativeDriver: false,
          easing: Easing.elastic(1),
        }).start();
        break;

      case 2:
        Animated.timing(this.state.shiftViewMargin, {
          toValue: (this.state.screenWidth / 3) * 2,
          duration: 300,
          useNativeDriver: false,
          easing: Easing.elastic(1),
        }).start();
        break;
      default:
        break;
    }
  }

  render() {
    return (
      <View
        style={
          Platform.OS === "ios"
            ? styles.bottomNavigationParentIos
            : styles.bottomNavigationParent
        }
      >
        <View style={styles.shiftBarContainer}>
          <Animated.View
            style={[
              styles.shiftBar,
              {
                marginLeft: this.state.shiftViewMargin,
              },
            ]}
          >
            <View style={styles.shiftView} />
          </Animated.View>
        </View>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={styles.tabItemParent}
            onPress={() => this.setCurrentPage(0)}
          >
            {/* <View style={styles.focusVisibleBar} /> */}
            {this.state.currentPage === 0 ? (
              <FoodColoredIcon style={styles.tabImage} width={22} height={22} />
            ) : (
              <FoodIcon style={styles.tabImage} width={22} height={22} />
            )}
            <Text
              style={
                this.state.currentPage === 0
                  ? styles.tabSelectedText
                  : styles.tabDefaultText
              }
            >
              FOOD
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tabItemParent}
            onPress={() => this.setCurrentPage(1)}
          >
            {this.state.currentPage === 1 ? (
              <GroceriesColoredIcon
                style={styles.tabImage}
                width={22}
                height={22}
              />
            ) : (
              <GroceriesIcon style={styles.tabImage} width={22} height={22} />
            )}
            <Text
              style={
                this.state.currentPage === 1
                  ? styles.tabSelectedText
                  : styles.tabDefaultText
              }
            >
              GROCERIES
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tabItemParent}
            onPress={() => this.setCurrentPage(2)}
          >
            {this.state.currentPage === 2 ? (
              <OrdersColoredIcon
                style={styles.tabImage}
                width={22}
                height={22}
              />
            ) : (
              <OrdersIcon style={styles.tabImage} width={22} height={22} />
            )}
            <Text
              style={
                this.state.currentPage === 2
                  ? styles.tabSelectedText
                  : styles.tabDefaultText
              }
            >
              ORDERS
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  bottomNavigationParentIos: {
    height: "auto",
    width: "100%",
    // backgroundColor: "red",
    position: "absolute",
    backgroundColor: "white",
    bottom: 0,
    justifyContent: "space-between",
    flexDirection: "column",
    paddingBottom: 34,
  },
  bottomNavigationParent: {
    height: "auto",
    width: "100%",
    position: "absolute",
    backgroundColor: "#fff",
    bottom: 0,
    justifyContent: "space-between",
    flexDirection: "column",
    paddingBottom: 24,
  },
  tabItemParent: {
    // marginTop: 4,
    height: "100%",
    flex: 1,
    // paddingRight: 10,
    marginRight: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "green",
    overflow: "hidden",
  },
  tabSelectedText: {
    paddingTop: 2,
    fontFamily: "fontBold",
    fontSize: 16,
    color: "#03B660",
  },
  tabDefaultText: {
    paddingTop: 2,
    fontFamily: "fontBold",
    fontSize: 16,
    color: "#3D3D3D",
  },
  tabImage: {
    marginBottom: 2,
    marginTop: 6,
  },
  focusVisibleBar: {
    height: 6,
    width: "55%",
    backgroundColor: "#03B660",
    marginBottom: 4,
    marginTop: -3,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },
  focusHiddendBar: {
    // height: "auto",
    // width: "auto",
    // backgroundColor: "transparent",
  },
  tabContainer: {
    width: "100%",
    height: "auto",
    flexDirection: "row",
    // backgroundColor: "yellow",
  },
  shiftBarContainer: {
    width: "100%",
    height: 5,
    // backgroundColor: "orange",
  },
  shiftBar: {
    width: "33.33%",
    height: 5,
    // backgroundColor: "brown",
    overflow: "hidden",
  },
  shiftView: {
    alignSelf: "center",
    height: 6,
    width: "55%",
    backgroundColor: "#03B660",
    marginBottom: 4,
    marginTop: -3,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },
});
