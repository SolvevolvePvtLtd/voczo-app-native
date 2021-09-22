import React from "react";
import PropTypes from "prop-types";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default class DlButton extends React.Component {
  render = () => (
    <TouchableOpacity style={styles.button} onPress={this.props.onClick}>
      <Text style={styles.buttonText}>{this.props.text}</Text>
    </TouchableOpacity>
  );
}

DlButton.propTypes = {
  text: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    marginTop: 10,
    backgroundColor: "#000",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
  },
});
