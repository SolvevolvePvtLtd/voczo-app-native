import React from "react";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaView, View } from "react-native";
import fontLoader from "./src/components/common/font-loader";
import { navigationRef } from "./src/navigation/root-navigator";
import MainPage from "./src/screens/main";
import Profile from "./src/screens/profile";
import Orders from "./src/screens/orders";
import RatingScreen from "./src/screens/orders/rating-screen";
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
          <SafeAreaView style={{
            flex: 1,
            marginTop: StatusBar.currentHeight,
            flexDirection: "column",
          }}>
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
                <ParentStack.Screen
                  name="ORDER_RATING"
                  component={RatingScreen}
                  options={{ headerShown: false }}
                />

              </ParentStack.Navigator>
            </NavigationContainer>
          </SafeAreaView>
        </GestureHandlerRootView>
      );
    } else {
      return <View></View>;
    }
  }
}
