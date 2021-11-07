import React from "react";
import PropTypes, { InferProps } from "prop-types";
import { StyleSheet, View, TextInput, Image, Text } from "react-native";

export default function CountryTextInput({
  isEditable,
  returnKeyType,
  placeholder,
  onChangeText
}: InferProps<typeof CountryTextInput.propTypes>) {
  return (
    <View style={styles.inputParent}>
      <Text style={styles.countryCode}>+91</Text>
      <TextInput
        editable={isEditable}
        keyboardType="number-pad"
        returnKeyType={returnKeyType}
        style={styles.input}
        placeholder={placeholder}
        onChangeText={onChangeText}
      />
    </View>
  );
}

CountryTextInput.propTypes = {
  isEditable: {
    type: PropTypes.bool,
    default: true
  },
  returnKeyType: {
    type: PropTypes.string,
    default: "done"
  },
  placeholder: {
    type: PropTypes.string,
    default: "Enter your mobile number"
  },
  onChangeText: {
    type: PropTypes.func,
    default: () => { }
  }
};

const styles = StyleSheet.create({
  inputParent: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    padding: 10,
    paddingStart: 14,
    borderRadius: 10,
    paddingEnd: 20,
    borderWidth: 1.5,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    paddingStart: 10,
    paddingEnd: 10,
    height: 48,
    width: "100%",
    fontSize: 18,
    fontFamily: "fontRegular",
  },
  countryCode: {
    fontWeight: "bold",
  },
  countryFlag: {
    width: 24,
    height: 14,
  },
});
