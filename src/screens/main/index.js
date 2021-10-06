import React from "react";
import BottomNavigation from "../../modules/ui/bottom-navigation";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import FoodList from "./food-list";
import GroceriesList from "./groceries-list";
import OrdersList from "./orders-list";
import FoodItemList from "./food-item-list";
import * as RootNavigation from "../../navigation/root-navigator";

const MainStack = createBottomTabNavigator();

export default function MainPage() {
  const pages = ["FoodList", "GroceriesList", "OrdersList"];

  function onTabNavigation(tab) {
    console.log(tab);
    RootNavigation.navigate(pages[tab]);
  }

  return (
    <View style={styles.groceriesParentView}>
      <MainStack.Navigator backBehavior="none" tabBar={(props) => <BottomNavigation {...props} />}>
        <MainStack.Screen
          name="FOOD"
          component={FoodList}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name="GROCERIES"
          component={GroceriesList}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name="ORDERS"
          component={OrdersList}
          options={{ headerShown: false }}
        />
      </MainStack.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  groceriesParentView: {
    height: "100%",
    width: "100%",
    backgroundColor: "red",
  },
});

export { FoodList, FoodItemList, GroceriesList, OrdersList };
