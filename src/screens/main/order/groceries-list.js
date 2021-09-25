import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";

export default class GroceriesList extends React.Component {
  render = () => <View style={styles.groceriesParentView}></View>;
}

const styles = StyleSheet.create({
  groceriesParentView: {
    height: "100%",
    width: "100%",
    backgroundColor: "red",
  },
});
