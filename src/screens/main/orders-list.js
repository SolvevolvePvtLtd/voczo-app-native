import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";

export default class OrdersList extends React.Component {
  render = () => <View style={styles.ordersParentView}></View>;
}

const styles = StyleSheet.create({
  ordersParentView: {
    height: "100%",
    width: "100%",
    backgroundColor: "yellow",
  },
});
