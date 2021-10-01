// import { StatusBar } from "expo-status-bar";
import React from "react";
import Dash from "react-native-dash";
import * as Font from "expo-font";
import LocationIcon from "../../../assets/icons/location.svg";
import SearchIcon from "../../../assets/icons/search.svg";

import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  StatusBar,
  Image,
  Alert,
} from "react-native";
import VendorCard from "../../modules/ui/vendorCard";
import BottomNavigation from "../../modules/ui/bottom-navigation";

export default function FoodList({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.addressBar}>
          <TouchableOpacity
            style={styles.TopBarLeft}
            onPress={() => Alert.alert("Location Fragment")}
          >
            <LocationIcon width={24} height={40} />
            <View style={styles.locationTextBar}>
              <Text style={styles.locationText}>
                Winners Apartment, Law Gate, Punjab
              </Text>
              {/* <Text style={styles.dottedLine}></Text> */}
              <Dash
                style={styles.dottedLine}
                dashGap={4}
                dashThickness={1}
                dashColor={"#000"}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              console.log("PROFILE TOUCH");
              navigation.navigate({ name: "PROFILE_STACK" });
            }}
          >
            <Image
              style={styles.profileIcon}
              source={require("../../../assets/icon.png")}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => Alert.alert("Search Fragment")}
        >
          <SearchIcon width={24} height={40} />
          <Text style={styles.searchText}>
            Search Shops, food and groceries...
          </Text>
        </TouchableOpacity>
        <VendorCard
          onClick={() => {
            navigation.navigate({ name: "FOOD_ITEM_LIST" });
          }}
          vendorName={"Sharma Fast Foods"}
          vendorImage={require("../../../assets/radomphoto.jpg")}
          vendorCuisine={"North Indian, Chinese"}
          ratingText={"New"}
        />
        <BottomNavigation />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    // backgroundColor: "#03B660",
  },
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
  },
  leftIcon: {
    height: 25,
    width: 20,
    alignSelf: "center",
    marginLeft: 8,
    marginRight: 10,
  },
  addressBar: {
    width: "100%",
    height: 50,
    paddingStart: 10,
    paddingEnd: 10,
    // backgroundColor: "red",
    justifyContent: "space-between",
    flexDirection: "row",
    alignSelf: "center",
  },
  locationTextBar: {
    width: "auto",
    // height: 30,
    marginLeft: 8,
    backgroundColor: "transparent",
    // backgroundColor: "green",
    alignSelf: "center",
  },
  locationText: {
    color: "black",
    marginBottom: 5,
    fontFamily: "fontBold",
  },
  dottedLine: { width: "100%" },
  TopBarLeft: {
    width: "auto",
    height: 40,
    // backgroundColor: "red",
    backgroundColor: "transparent",
    justifyContent: "center",
    flexDirection: "row",
    alignSelf: "center",
  },
  profileIcon: {
    height: 35,
    width: 35,
    marginRight: 8,
    alignSelf: "center",
    borderRadius: 40,
  },
  searchBar: {
    height: 47,
    width: 360,
    alignSelf: "center",
    alignItems: "center",
    paddingLeft: 8,
    paddingRight: 8,
    // justifyContent: "flex-start",
    // backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "grey",
    marginBottom: 20,
  },
  searchText: {
    color: "black",
    marginBottom: 5,
    fontFamily: "fontBold",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    opacity: 0.3,
  },
});
