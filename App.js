import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { View } from "react-native";
import fontLoader from "./src/modules/ui/font-loader";
import MainPage from "./src/screens/main";
import { navigationRef } from "./src/navigation/root-navigator";
import Profile from "./src/screens/profile";
import Login from "./src/screens/auth/login/login";
import { FoodItemList } from "./src/screens/main";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const ParentStack = createStackNavigator();
const LoginStack = createStackNavigator();

export default class App extends React.Component {
  state = {
    fontsLoaded: false,
  };

  async loadFonts() {
    await fontLoader();
    this.setState({ fontsLoaded: true });
  }

  componentDidMount() {
    this.loadFonts();
  }

  render() {
    if (this.state.fontsLoaded) {
      return (
        <GestureHandlerRootView style={{ width: "100%", height: "100%" }}>
          <NavigationContainer ref={navigationRef}>
            {/* <LoginStack.Navigator>
              <LoginStack.Screen name="LOGIN" component={Login}
                options={{ headerShown: false }} />
            </LoginStack.Navigator> */}
            <ParentStack.Navigator>
              <ParentStack.Screen
                name="MAIN"
                component={MainPage}
                options={{ headerShown: false }}
              />
              <ParentStack.Screen
                name="PROFILE_STACK"
                component={Profile}
                options={{ headerShown: false }}
              />
              <ParentStack.Screen
                name="FOOD_ITEM_LIST"
                component={FoodItemList}
                options={{ headerShown: false }}
              />
            </ParentStack.Navigator>
          </NavigationContainer>
        </GestureHandlerRootView>
      );
    } else {
      return <View></View>;
    }
  }
}
