import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import ProfilePage from './profile';
import AddressBook from './address-book';
import AboutPage from './about-page';
import OpenUrl from '../others/open-url';
import EditProfile from './edit-profile';
import AddAddress from '../others/add-address';
import ReferAShop from './refer-a-shop';
import { SafeAreaView } from 'react-navigation';

const ProfileStack = createStackNavigator();

export default function Profile() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#fff',
      }}
    >
      <View style={styles.groceriesParentView}>
        <ProfileStack.Navigator initialRouteName="PROFILE">
          <ProfileStack.Screen
            name="PROFILE"
            component={ProfilePage}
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
          <ProfileStack.Screen
            name="EDIT_PROFILE"
            component={EditProfile}
            options={{ headerShown: false }}
          />
          <ProfileStack.Screen
            name="ADD_ADDRESS"
            component={AddAddress}
            options={{ headerShown: false }}
          />
          <ProfileStack.Screen
            name="REFER_A_SHOP"
            component={ReferAShop}
            options={{ headerShown: false }}
          />
        </ProfileStack.Navigator>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  groceriesParentView: {
    height: '100%',
    width: '100%',
    backgroundColor: 'red',
  },
});

// export { FoodList, FoodItemList, GroceriesList, OrdersList };
