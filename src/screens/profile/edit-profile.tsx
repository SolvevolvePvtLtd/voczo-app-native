import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
} from "react-native";
import React from "react";

import TextField from "../../components/common/text-field";
import PhoneIcon from "../../../assets/icons/phone.svg";
import EmailIcon from "../../../assets/icons/email.svg";
import BackNavigationIcon from "../../../assets/icons/back-navigation-icon.svg";

export default function EditProfile({ navigation }: any) {
  const keyboardVerticalOffset = Platform.OS === 'ios' ? 50 : 0
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            {/*// @ts-ignore */}
            <BackNavigationIcon width={24} height={24} />
          </TouchableOpacity>
          <Text style={styles.EditProfileTitle} numberOfLines={1}>
            Edit Profile
          </Text>
        </View>
        <View style={styles.dividerLine}></View>
        <TextField title="Your Name" placeholder="Full Name" />
        <TextField
          title="Phone Number"
          icon={PhoneIcon}
          keyboardType="number-pad"
          returnKeyType="done"
          placeholder="Phone Number"
        />
        <TextField
          title="Email ID"
          icon={EmailIcon}
          placeholder="Email Address"
        />
        <View style={styles.SaveContainer}>
          <TouchableOpacity style={styles.SaveView}>
            <Text style={{ ...styles.CloseSaveTextStyle, color: "white" }}>
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    flexDirection: "column",
  },
  topContainer: {
    // width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    // backgroundColor: "green",
    paddingStart: 20,
    paddingEnd: 20,
  },
  EditProfileTitle: {
    color: "#000",
    // alignSelf: "flex-start",
    fontFamily: "fontBold",
    fontSize: 22,
    marginLeft: 15,
    alignSelf: "center",
  },
  SaveContainer: {
    width: "100%",
    backgroundColor: "white",
    position: "absolute",
    bottom: 0,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  SaveView: {
    backgroundColor: "#14B61B",
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 15,
  },
  CloseSaveTextStyle: {
    fontFamily: "fontSemiBold",
    fontSize: 20,
  },
  dividerLine: {
    height: 1.5,
    // width: "100%",
    backgroundColor: "#3D3D3D",
    opacity: 0.07,
    marginBottom: 5,
  },
});
