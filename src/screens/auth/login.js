import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import VzButton from "../../components/common/vz-button";
import CountryTextInput from "../../../src/components/common/country-text-input";
import { StatusBar } from "expo-status-bar";

export default function Login({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : null}
    >
      <View style={styles.container}>
        <View style={{ flex: 1, justifyContent: "flex-end", marginBottom: 30 }}>
          <CountryTextInput
            keyboardType="number-pad"
            returnKeyType="done"
            placeholder="Phone Number"
            onChangeText={(text) => console.log("Changed:", text)}
          />
          <VzButton
            text="Send OTP"
            onClick={() => {
              console.log("VzButton click");
            }}
          ></VzButton>

          <View style={styles.divider} />

          <Text style={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "darkorange",
  },
  container: {
    padding: 10,
    flex: 1,
    marginHorizontal: 20,
    flexDirection: "column",
  },
  input: {
    paddingStart: 20,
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
    marginTop: 28,
  },
});
