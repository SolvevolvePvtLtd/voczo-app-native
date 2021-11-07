import React from "react";
import PropTypes, { InferProps } from "prop-types";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function VzButton(props: InferProps<typeof VzButton.propTypes>) {
  return (
    <TouchableOpacity style={{
      ...styles.button,
      backgroundColor: props.backgroundColor,
    }} onPress={props.onClick} >
      <Text style={{
        ...styles.buttonText,
        color: props.textColor,
      }}>{props.text}</Text>
    </TouchableOpacity >
  );
}

VzButton.propTypes = {
  text: PropTypes.string.isRequired,
  backgroundColor: {
    type: PropTypes.string,
  },
  textColor: {
    type: PropTypes.string,
  },
  onClick: {
    type: PropTypes.func,
  },
};

VzButton.defaultProps = {
  backgroundColor: "#000000",
  textColor: "#ffffff",
  onClick: () => { },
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
    fontSize: 16,
    fontFamily: "fontSemiBold",
  },
});
