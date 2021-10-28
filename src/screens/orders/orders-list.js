import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,

} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import CurrentOrders from "../../components/orders/current-orders";
import PastOrders from "../../components/orders/past-orders";
import React from "react";

export default function OrdersList({ navigation }) {

  return (
    <SafeAreaView style={styles.parent}>
      <Text style={styles.titleText} numberOfLines={1}>
        Your Orders
      </Text>
      <ScrollView style={{ flex: 1 }}>
        <View >
          <CurrentOrders />
        </View>

        <View style={styles.pastOrdersParent}>
          <Text style={styles.subtitleText}>Past Orders</Text>
          <PastOrders navigation={navigation} />
          <PastOrders navigation={navigation} />
          <PastOrders navigation={navigation} />
          <PastOrders navigation={navigation} />
          <PastOrders navigation={navigation} />
          <PastOrders navigation={navigation} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  parent: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
    // backgroundColor: "yellow",
    // paddingHorizontal: 10,    
    backgroundColor: "#ffffff",
    marginBottom: 80
  },
  pastOrdersParent: {
    paddingStart: 10,
    paddingEnd: 10,
    paddingTop: 10,
    // backgroundColor: "red"
  },
  titleText: {
    // color: "#3D3D3D",
    color: "#000",
    alignSelf: "center",
    fontFamily: "fontBold",
    fontSize: 23,
    // letterSpacing: 1,
    paddingTop: 10,
    marginBottom: 25,
  },
  broadDividerLine: {
    height: 6,
    backgroundColor: "#f3f3f3",
    // opacity: 0.07,
  },
  subtitleText: {
    color: "#000",
    alignSelf: "flex-start",
    fontFamily: "fontBold",
    fontSize: 23,
    // letterSpacing: 1,
    marginBottom: 12
  },
});
