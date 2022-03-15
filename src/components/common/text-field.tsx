import React from "react";
import PropTypes, { InferProps } from "prop-types";
import { StyleSheet, View, TextInput, Image, Text } from "react-native";
import ProfileCircle from "../../../assets/icons/profile-circle.svg";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
export default function TextField(
  props: InferProps<typeof TextField.propTypes>) {
  return (
    <View style={styles.InputFieldView}>
      {props.title ? (
        <Text style={styles.InputFieldTitleText}>{props.title}</Text>
      ) : (
        <></>
      )}
      <View style={styles.inputParent}>
        {props.icon ? (
          <View style={styles.InputFieldIconView}>
            {React.createElement(props.icon, { width: 25, height: 25 })}
          </View>
        ) : (
          <></>
        )}
        <TextInput
          keyboardType={props.keyboardType}
          returnKeyType={props.returnKeyType}
          style={styles.input}
          placeholder={props.placeholder}
          onChangeText={props.onChangeText}
        />
      </View>
    </View>
  );
}

TextField.propTypes = {
  title: PropTypes.string,
  icon: PropTypes.elementType,
  placeholder: PropTypes.string,
  keyboardType: PropTypes.string,
  returnKeyType: PropTypes.string,
  onChangeText: PropTypes.func,
  isEditable: PropTypes.bool
  // isEditable: {
  //   type: PropTypes.bool,
  //   default: true
  // },
  // icon: PropTypes.elementType,
  // returnKeyType: {
  //   type: PropTypes.string,
  //   default: "done"
  // },
  // keyboardType: {
  //   type: PropTypes.string,
  //   default: "default"
  // },
  // placeholder: {
  //   type: PropTypes.string,
  //   default: "Enter your text"
  // },
  // onChangeText: {
  //   type: PropTypes.func,
  //   default: () => { }
  // }
};

TextField.defaultProps = {
  isEditable: true,
  returnKeyType: "done",
  keyboardType: "default",
  placeholder: "Enter your text",
  onChangeText: () => { }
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
