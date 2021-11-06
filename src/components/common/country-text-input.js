import React from "react";
import PropTypes from "prop-types";
import { StyleSheet, View, TextInput, Image, Text } from "react-native";

export default class CountryTextInput extends React.Component {
  render = () => (
    <View style={styles.inputParent} onPress={this.props.onClick}>
      <Text style={styles.countryCode}>+91</Text>
      <TextInput
        keyboardType={this.props.keyboardType}
        returnKeyType={this.props.returnKeyType}
        style={styles.input}
        placeholder={this.props.placeholder}
        onChangeText={this.props.onChangeText}
      />
    </View>
  );
}

CountryTextInput.propTypes = {
  keyboardType: PropTypes.string,
  isEnabled: PropTypes.bool,
  returnKeyType: PropTypes.string,
  placeholder: PropTypes.string,
  onChangeText: PropTypes.func,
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
