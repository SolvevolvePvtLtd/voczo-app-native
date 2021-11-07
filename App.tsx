import React from "react";
import { StatusBar } from "expo-status-bar";
import { StatusBar as StatusBarNative } from "react-native";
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
import Login from "./src/screens/auth/login";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ApolloProvider } from "@apollo/client";
import client from "./src/graphql/ApolloProvider";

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
          <ApolloProvider client={client}>
            <NavigationContainer ref={navigationRef}>

              {/* // Auth section start */}
              <StatusBar
                backgroundColor="transparent"
                style="light"
                animated={true}
                translucent={true}
              />
              <LoginStack.Navigator>
                <LoginStack.Screen name="LOGIN" component={Login}
                  options={{ headerShown: false }} />
              </LoginStack.Navigator>
              {/* // Auth section end */}


              {/* // main section start */}
              {/* <SafeAreaView style={{
                flex: 1,
                marginTop: StatusBarNative.currentHeight,
                flexDirection: "column",
              }}>
                <StatusBar
                  backgroundColor="transparent"
                  style="dark"
                  animated={true}
                  translucent={false}
                />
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
              </SafeAreaView> */}
              {/* // main section end */}

            </NavigationContainer>
          </ApolloProvider>
        </GestureHandlerRootView>
      );
    } else {
      return <View></View>;
    }
  }
}
