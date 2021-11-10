import React from "react";
import {
  StyleSheet,
  View,
  Dimensions,
} from "react-native";

import {
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";

import ExistingAddress from "../../components/others/existing-address";


export default function CollapsibleAddressBook() {
  return (
    <View style={styles.container}>
      <BottomSheetScrollView style={styles.scrollViewContainer}
      >
        <ExistingAddress />
        <View style={styles.dividerLine}></View>
        <ExistingAddress />
        <View style={styles.dividerLine}></View>
        <ExistingAddress />
        <View style={styles.dividerLine}></View>
        <ExistingAddress />
      </BottomSheetScrollView >
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    height: Dimensions.get("window").height * 0.45,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
  },
  scrollViewContainer: {
    flex: 1,
  },
  contentContainer: {
    // flex: 1,
    flexDirection: "column",
    paddingStart: 20,
    paddingEnd: 20,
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
  MyAddress: {
    color: "#000",
    // alignSelf: "flex-start",
    fontFamily: "fontBold",
    fontSize: 22,
    marginLeft: 15,
    alignSelf: "center",
  },
  addNewAddressContainer: {
    // width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 15,
    // backgroundColor: "green",
    paddingStart: 20,
    paddingEnd: 20,
  },
  addNewAddressText: {
    color: "#000",
    alignSelf: "center",
    fontFamily: "fontSemiBold",
    fontSize: 18,
    paddingLeft: 8,
    letterSpacing: 0.5,
  },
  dividerLine: {
    height: 1.5,
    // width: "100%",
    backgroundColor: "#3D3D3D",
    opacity: 0.07,
  },
  existingAddressContainer: {
    // width: "100%",
    flexDirection: "row",
    paddingVertical: 20,
    alignItems: "center",
    // marginVertical: 10,
    // backgroundColor: "green",
  },
  imageAddressContainer: {
    // width: "20%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    // backgroundColor: "red",
    marginRight: 15,
  },
  detailsAddressContainer: {
    // width: "70%",
    justifyContent: "flex-start",
    flexShrink: 1,
    paddingEnd: 10,
  },
  detailsAddressName: {
    color: "#000",
    fontFamily: "fontSemiBold",
    fontSize: 18,
    paddingBottom: 4,
  },
  detailsAddress: {
    color: "#000",
    fontFamily: "fontRegular",
    fontSize: 15,
  },
  menuIconParent: {
    justifyContent: "flex-end",
    flexDirection: "row",
  },
  menuIconVerticalContainer: {
    padding: 10,
  },
});