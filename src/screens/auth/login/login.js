import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import DlButton from "../../../modules/button/button";

export default function Login({ navigation }) {
  return (
    <SafeAreaView style={styles.parent}>
      <View style={styles.container}>
        {/* <View style={{ flex: 1, backgroundColor: "red" }} /> */}
        <View style={{ flex: 3, justifyContent: "flex-end", marginBottom: 30 }}>
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            onChangeText={(text) => console.log("Changed:", text)}
          />
          <DlButton
            text="Send OTP"
            onClick={() => {
              console.log("DlButton click");
            }}
          ></DlButton>

          <View style={styles.divider} />

          <Text style={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
        {/* <View style={{ flex: 1, backgroundColor: "green" }} /> */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "darkorange",
    // alignItems: "center",
    // justifyContent: "center",
  },
  container: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: "column",
  },
  input: {
    height: 48,
    borderWidth: 1.5,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
  },
  divider: {
    height: 1,
    marginTop: 32,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  terms: {
    textAlign: "center",
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 32,
  },
});
