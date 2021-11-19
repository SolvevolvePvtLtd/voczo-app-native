import React from "react";
import BottomNavigation from "../../components/common/bottom-navigation";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View } from "react-native";
import FoodList from "./food-list";
import GroceriesList from "./groceries-list";
import OrdersList from "../orders/orders-list";
import FoodItemList from "./food-item-list";
import * as RootNavigation from "../../navigation/root-navigator";
import { SafeAreaView } from 'react-navigation';


const MainStack = createBottomTabNavigator();

export default function MainPage() {
  const pages = ["FoodList", "GroceriesList", "OrdersList"];

  return (
    <SafeAreaView style={{
      flex: 1,
      flexDirection: "column",
      backgroundColor: "#fff",
    }}>
      <View style={styles.groceriesParentView}>
        <MainStack.Navigator
          backBehavior="none"
          tabBar={(props) => <BottomNavigation {...props} />}>
          <MainStack.Screen
            name="FOOD"
            component={FoodList}
            options={{ headerShown: false }}
          />
          {/* <MainStack.Screen
          name="GROCERIES"
          component={GroceriesList}
          options={{ headerShown: false }}
        /> */}
          <MainStack.Screen
            name="ORDERS"
            component={OrdersList}
            options={{ headerShown: false }}
          />
        </MainStack.Navigator>
      </View>
    </SafeAreaView>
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
