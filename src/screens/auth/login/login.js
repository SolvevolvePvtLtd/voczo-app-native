import React from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import DlButton from "../../../modules/ui/button";
import CountryTextInput from "../../../modules/ui/countryTextInput";

export default function Login({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: "flex-end", marginBottom: 30 }}>
          <CountryTextInput
            keyboardType="number-pad"
            returnKeyType="done"
            placeholder="Phone Number"
            onChangeText={(text) => console.log("Changed:", text)}
          />
          <DlButton
            text="Send OTP"
            onClick={() => {
              console.log("DlButton click");
              navigation.navigate("MainPage");
            }}
          ></DlButton>

          <View style={styles.divider} />

          <Text style={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "darkorange",
  },
  container: {
    padding: 20,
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
