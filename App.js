import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Login from "./src/screens/auth/login/login";
import FoodList from "./src/screens/main/order/food-list";
import { View } from "react-native";
import fontLoader from "./src/modules/ui/font-loader";
// import { TabNavigator } from "react-navigation";

const AuthStack = createStackNavigator();
const MainStack = createStackNavigator();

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
        <NavigationContainer>
          {/* <AuthStack.Navigator>
          <AuthStack.Screen
            name="Login"
            component={Login}
            options={{ headerShown: false }}
          />
        </AuthStack.Navigator> */}
          <MainStack.Navigator>
            <MainStack.Screen
              name="Main"
              component={FoodList}
              options={{ headerShown: false }}
            />
          </MainStack.Navigator>
        </NavigationContainer>
      );
    } else {
      return <View></View>;
    }
  }
}
