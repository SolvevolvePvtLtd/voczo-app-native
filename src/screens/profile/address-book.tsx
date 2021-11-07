import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
} from "react-native";


import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import AddIconColored from "../../../assets/icons/plusColored.svg";
import LocationIcon from "../../../assets/icons/location.svg";
import MenuIcon from "../../components/common/menu-icon"
import MenuVertical from "../../../assets/icons/menuVertical.svg"


export default function AddressBook({ navigation }: any) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            {/*// @ts-ignore */}
            <BackNavigationIcon width={24} height={24} />
          </TouchableOpacity>
          <Text style={styles.MyAddress} numberOfLines={1}>
            My Addresses
          </Text>
        </View>
        <View style={styles.dividerLine}></View>
        <TouchableOpacity style={styles.addNewAddressContainer} onPress={() => {
          navigation.navigate({ name: "ADD_ADDRESS" });
        }}>
          {/*// @ts-ignore */}
          <AddIconColored width={17} height={17} />
          <Text style={styles.addNewAddressText} numberOfLines={1}>
            Add Address
          </Text>
        </TouchableOpacity>
        <View style={styles.dividerLine}></View>
        <View style={styles.contentContainer}>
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
                {/*// @ts-ignore */}
                <MenuVertical width={17} height={17} />
              </TouchableOpacity>
            </View>
          </View>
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
                {/*// @ts-ignore */}
                <MenuVertical width={17} height={17} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.dividerLine}></View><View style={styles.existingAddressContainer}>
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
                {/*// @ts-ignore */}
                <MenuVertical width={17} height={17} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.dividerLine}></View><View style={styles.existingAddressContainer}>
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
                {/*// @ts-ignore */}
                <MenuVertical width={17} height={17} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.dividerLine}></View>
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
  contentContainer: {
    flex: 1,
    flexDirection: "column",
    // backgroundColor: "#03B660",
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
    paddingVertical: 15,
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
    // backgroundColor: "pink",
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
    // backgroundColor: "red",

  },
});


