import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
} from "react-native";
import CurrentOrders from "../../components/main/current-orders";
import PastOrders from "../../components/main/past-orders";

export default class OrdersList extends React.Component {
  render = () => (

    <SafeAreaView style={styles.container}>
      <Text style={styles.titleText} numberOfLines={1}>
        Your Orders
      </Text>
      <View style={{ marginBottom: 20 }}>
        <CurrentOrders />
      </View>
      <View style={styles.sidePadding}>
        <PastOrders />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
    // backgroundColor: "yellow",
    // paddingHorizontal: 10,    
    backgroundColor: "#ffffff",
  },
  sidePadding: {
    paddingStart: 10,
    paddingEnd: 10,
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
});
