import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
  SafeAreaView,
} from "react-native";

import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import AddIconColored from "../../../assets/icons/plusColored.svg";
import LocationIcon from "../../../assets/icons/location.svg";
import MenuIcon from "../../modules/ui/menu-icon"
import MenuVertical from "../../../assets/icons/menuVertical.svg"


export default function AddressBook({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <BackNavigationIcon width={22} height={22} />
          </TouchableOpacity>
        </View>
        <Text style={styles.MyAddress} numberOfLines={1}>
          My Addresses
        </Text>
        <TouchableOpacity style={styles.addNewAddressContainer}>
          <AddIconColored width={17} height={17} />
          <Text style={styles.addNewAddressText} numberOfLines={1}>
            Add Address
          </Text>
        </TouchableOpacity>
        <View style={styles.dividerLine}></View>
        <View style={styles.existingAddressContainer}>

          <View style={styles.imageAddressContainer}>
            <MenuIcon Icon={LocationIcon} />
          </View>
          <View style={styles.detailsAddressContainer}>
            <Text style={styles.detailsAddressName} numberOfLines={1}>
              Miraz Home
            </Text>
            <Text style={styles.detailsAddress} numberOfLines={2}>
              Winners Appartment, Law Gate, LPU, Near Addiction Villa
            </Text>
          </View>
          <View style={styles.menuIconParent}>
            <TouchableOpacity style={styles.menuIconVerticalContainer}>
              <MenuVertical style={styles.menuIconVertical} width={17} height={17} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.dividerLine}></View>
      </SafeAreaView>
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
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
    // backgroundColor: "#03B660",
    paddingStart: 20,
    paddingEnd: 20,
  },
  addressBookParentView: {
    height: "100%",
    width: "100%",
    // backgroundColor: "green",
  },
  topContainer: {
    width: "100%",
    height: 50,
    flexDirection: "row",
    alignItems: "center",
  },
  MyAddress: {
    // color: "#3D3D3D",
    color: "#000",
    alignSelf: "flex-start",
    fontFamily: "fontSemiBold",
    fontSize: 23,
    // letterSpacing: 1,
    paddingTop: 5,
  },
  addNewAddressContainer: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
  },
  addNewAddressText: {
    color: "#000",
    alignSelf: "center",
    fontFamily: "fontSemiBold",
    fontSize: 15,
    paddingLeft: 8,
    letterSpacing: 0.5,
  },
  dividerLine: {
    height: 1.5,
    width: "100%",
    backgroundColor: "#3D3D3D",
    opacity: 0.07,
  },
  existingAddressContainer: {
    width: "100%",
    flexDirection: "row",
    paddingVertical: 10,
    alignItems: "center",
    marginVertical: 10,

  },
  imageAddressContainer: {
    width: "20%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    // backgroundColor: "red",
  },
  detailsAddressContainer: {
    width: "70%",
    justifyContent: "flex-start",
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
    padding: 5,
  },
});


