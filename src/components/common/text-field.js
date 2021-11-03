import React from "react";
import PropTypes from "prop-types";
import { StyleSheet, View, TextInput, Image, Text } from "react-native";
import ProfileCircle from "../../../assets/icons/profileCircle.svg";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
export default class TextField extends React.Component {
  render = () => (
    <View style={styles.InputFieldView}>
      {this.props.title ? (
        <Text style={styles.InputFieldTitleText}>{this.props.title}</Text>
      ) : (
        <></>
      )}
      <View style={styles.inputParent} onPress={this.props.onClick}>
        {this.props.icon ? (
          <View style={styles.InputFieldIconView}>
            {React.createElement(this.props.icon, { width: 25, height: 25 })}
          </View>
        ) : (
          <></>
        )}
        <TextInput
          keyboardType={this.props.keyboardType}
          returnKeyType={this.props.returnKeyType}
          style={styles.input}
          placeholder={this.props.placeholder}
          onChangeText={this.props.onChangeText}
        />
      </View>
    </View>
  );
}

TextField.propTypes = {
  keyboardType: PropTypes.string,
  isEnabled: PropTypes.bool,
  returnKeyType: PropTypes.string,
  placeholder: PropTypes.string,
  onChangeText: PropTypes.func,
};

const styles = StyleSheet.create({
  InputFieldView: {
    // height: 50,
    // width: "100%",
    // backgroundColor: "pink",
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  InputFieldTitleText: {
    color: "#3b3b3b",
    fontFamily: "fontSemiBold",
    fontSize: 20,
    marginBottom: 5,
  },
  inputParent: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    // padding: 10,
    // paddingStart: 14,
    borderRadius: 10,
    // paddingEnd: 20,
    borderWidth: 1.5,
    borderColor: "#ddd",
    // backgroundColor: "#fff",
    overflow: "hidden",
    // backgroundColor: "yellow",
  },
  InputFieldIconView: {
    height: "100%",
    aspectRatio: 1,
    backgroundColor: "#f8f8f8",
    justifyContent: "center",
    alignItems: "center",
    // paddingLeft: 10,
  },
  input: {
    paddingStart: 10,
    paddingEnd: 10,
    height: 48,
    width: "100%",
    fontFamily: "fontSemiBold",
    fontSize: 15,
  },
  countryCode: {
    fontWeight: "bold",
  },
  countryFlag: {
    width: 24,
    height: 14,
  },
});
