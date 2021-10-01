import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { SvgXml } from "react-native-svg";

export default function SearchAddress({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.container}></SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    // backgroundColor: "#03B660",
  },
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
  },
});
