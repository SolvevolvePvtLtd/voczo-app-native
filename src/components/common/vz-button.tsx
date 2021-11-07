import React from "react";
import PropTypes, { InferProps } from "prop-types";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function VzButton(props: InferProps<typeof VzButton.propTypes>) {
  return (
    <TouchableOpacity style={styles.button} onPress={props.onClick}>
      <Text style={styles.buttonText}>{props.text}</Text>
    </TouchableOpacity>
  );
}

VzButton.propTypes = {
  text: PropTypes.string.isRequired,
  onClick: {
    type: PropTypes.func.isRequired,
    default: () => { },
  },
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
