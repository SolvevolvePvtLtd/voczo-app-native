import React, { useState, useEffect } from 'react';
import * as Font from 'expo-font';

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
  Platform,
} from 'react-native';

import FoodColoredIcon from '../../../assets/icons/food-colored.svg';
import GroceriesColoredIcon from '../../../assets/icons/groceries-colored.svg';
import OrdersColoredIcon from '../../../assets/icons/orders-colored.svg';
import FoodIcon from '../../../assets/icons/food.svg';
import GroceriesIcon from '../../../assets/icons/groceries.svg';
import OrdersIcon from '../../../assets/icons/orders.svg';
import { ParamListBase, TabNavigationState } from '@react-navigation/routers';
import {
  BottomTabDescriptorMap,
  BottomTabNavigationEventMap,
} from '@react-navigation/bottom-tabs/lib/typescript/src/types';
import { NavigationHelpers } from '@react-navigation/core';

export default function BottomNavigation({
  state,
  descriptors,
  navigation,
}: {
  state: TabNavigationState<ParamListBase>;
  descriptors: BottomTabDescriptorMap;
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>;
  // state: any,
  // descriptors: any,
  // navigation: any
}) {
  const [currentPage, setCurrentPage] = useState(0);
  const [shiftViewMargin, setShiftViewMargin] = useState(new Animated.Value(0));
  const screenWidth = Dimensions.get('window').width;

  const changePage = (page: number) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: state.routes[page].key,
      canPreventDefault: true,
    });

    if (page !== state.index && !event.defaultPrevented) {
      navigation.navigate(state.routes[page].name);
      animateShiftBar(page);
      setCurrentPage(page);
    }
  };

  const animateShiftBar = (page: number) => {
    switch (page) {
      case 0:
        Animated.timing(shiftViewMargin, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
          easing: Easing.elastic(1),
        }).start();
        break;
      // case 1:
      //   Animated.timing(shiftViewMargin, {
      //     toValue: screenWidth / 3,
      //     duration: 300,
      //     useNativeDriver: false,
      //     easing: Easing.elastic(1),
      //   }).start();
      //   break;

      case 1:
        Animated.timing(shiftViewMargin, {
          toValue: screenWidth / 2,
          duration: 300,
          useNativeDriver: false,
          easing: Easing.elastic(1),
        }).start();
        break;
      default:
        break;
    }
  };

  // render() {
  return (
    <View
      style={
        Platform.OS === 'ios'
          ? styles.bottomNavigationParentIos
          : styles.bottomNavigationParent
      }
    >
      <View style={styles.shiftBarContainer}>
        <Animated.View
          style={[
            styles.shiftBar,
            {
              marginLeft: shiftViewMargin,
            },
          ]}
        >
          <View style={styles.shiftView} />
        </Animated.View>
      </View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={styles.tabItemParent}
          onPress={() => changePage(0)}
        >
          {/* <View style={styles.focusVisibleBar} /> */}
          {currentPage === 0 ? (
            // @ts-ignore
            <FoodColoredIcon width={22} height={22} />
          ) : (
            // @ts-ignore
            <FoodIcon width={22} height={22} />
          )}
          <Text
            style={
              currentPage === 0 ? styles.tabSelectedText : styles.tabDefaultText
            }
          >
            FOOD
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          style={styles.tabItemParent}
          onPress={() => changePage(1)}>
          {currentPage === 1 ? (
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
              currentPage === 1 ? styles.tabSelectedText : styles.tabDefaultText
            }>
            GROCERIES
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={styles.tabItemParent}
          onPress={() => changePage(1)}
        >
          {currentPage === 1 ? (
            // @ts-ignore
            <OrdersColoredIcon width={22} height={22} />
          ) : (
            // @ts-ignore
            <OrdersIcon width={22} height={22} />
          )}
          <Text
            style={
              currentPage === 1 ? styles.tabSelectedText : styles.tabDefaultText
            }
          >
            ORDERS
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
// }

const styles = StyleSheet.create({
  bottomNavigationParentIos: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#fff',
    // backgroundColor: "red",
    justifyContent: 'space-between',
    flexDirection: 'column',
    shadowColor: '#DBDBDB',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  bottomNavigationParent: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#fff',
    // backgroundColor: "red",
    justifyContent: 'space-between',
    flexDirection: 'column',
    paddingBottom: 18,
    shadowColor: '#DBDBDB',
    elevation: 10,
  },
  tabItemParent: {
    height: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 2,
    marginTop: 6,
    // backgroundColor: "green",
  },
  tabSelectedText: {
    paddingTop: 2,
    fontFamily: 'fontBold',
    fontSize: 16,
    color: '#03B660',
  },
  tabDefaultText: {
    paddingTop: 2,
    fontFamily: 'fontBold',
    fontSize: 16,
    color: '#3D3D3D',
  },

  focusVisibleBar: {
    height: 6,
    width: '55%',
    backgroundColor: '#03B660',
    marginBottom: 4,
    marginTop: -3,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },
  tabContainer: {
    width: '100%',
    height: 'auto',
    flex: 1,
    flexDirection: 'row',
    paddingTop: 8,
    // backgroundColor: "yellow",
  },
  shiftBarContainer: {
    width: '100%',
    height: 5,
    // backgroundColor: "orange",
  },
  shiftBar: {
    // width: "33.33%",
    width: '50%',
    height: 5,
    // backgroundColor: "brown",
    overflow: 'hidden',
  },
  shiftView: {
    alignSelf: 'center',
    height: 6,
    width: '85%',
    backgroundColor: '#03B660',
    marginBottom: 4,
    marginTop: -3,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },
});
