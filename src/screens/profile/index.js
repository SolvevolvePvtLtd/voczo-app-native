import React from "react";
import BottomNavigation from "../../modules/ui/bottom-navigation";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import Profile from "./profile";
import AddressBook from "./address-book";
import AboutPage from "./about-page";
import OpenUrl from "../others/open-url";

const ProfileStack = createStackNavigator();


export default function MainPage() {
  return (
    <View style={styles.groceriesParentView}>
      <ProfileStack.Navigator initialRouteName="PROFILE">
        <ProfileStack.Screen
          name="PROFILE"
          component={Profile}
          options={{ headerShown: false }}
        />
        <ProfileStack.Screen
          name="ADDRESS_BOOK"
          component={AddressBook}
          options={{ headerShown: false }}
        />
        <ProfileStack.Screen
          name="ABOUT_PAGE"
          component={AboutPage}
          options={{ headerShown: false }}
        />
        <ProfileStack.Screen
          name="WEBVIEW"
          component={OpenUrl}
          options={{ headerShown: false }}
        />
      </ProfileStack.Navigator>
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

// export { FoodList, FoodItemList, GroceriesList, OrdersList };
