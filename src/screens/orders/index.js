import React from "react";
import { StyleSheet, View } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import RatingScreen from "./rating-screen";
const OrdersStack = createStackNavigator();

export default function Orders() {
    return (
        <View style={styles.groceriesParentView}>
            <OrdersStack.Navigator initialRouteName="RATING">
                <OrdersStack.Screen
                    name="RATING"
                    component={RatingScreen}
                    options={{ headerShown: false }}
                />
            </OrdersStack.Navigator>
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
