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
import ProfileDefaultIcon from "../../../assets/icons/userProfile.svg";

export default function FoodList({ navigation }) {
  return (
    <View
      style={styles.parent}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.vendorContainer}>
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
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                console.log("PROFILE TOUCH");
                navigation.navigate({ name: "PROFILE_STACK" });
              }}
            >
              {/* <Image
                style={styles.profileIcon}
                source={require("../../../assets/icon.png")}
              /> */}
              <View style={styles.profileIconView}>
                <ProfileDefaultIcon width={22} height={22} style={styles.profileSVG} />
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={styles.searchBar}
          >
            <SearchIcon width={22} height={22} />
            <TextInput style={styles.searchText}
              placeholder="Search Shops, food and groceries..."
              returnKeyType="done"
            />
          </View>
          <VendorCard
            onClick={() => {
              navigation.navigate({ name: "FOOD_ITEM_LIST" });
            }}
            vendorName={"Sharma Fast Foods"}
            vendorImage={require("../../../assets/radomphoto.jpg")}
            vendorCuisine={"North Indian, Chinese"}
            ratingText={"New"}
          />
        </View>
        <BottomNavigation />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
    backgroundColor: "white",
  },
  addressBar: {
    width: "100%",
    // backgroundColor: "red",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingRight: 5,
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
    color: "#3D3D3D",
    fontFamily: "fontSemiBold",
    fontSize: 17,
  },
  TopBarLeft: {
    // width: "auto",
    // height: 40,
    // backgroundColor: "red",
    backgroundColor: "transparent",
    justifyContent: "center",
    flexDirection: "row",
    alignSelf: "center",
  },
  profileIconView: {
    // height: 35,
    // width: 35,
    // marginRight: 8,
    // alignSelf: "center",
    borderRadius: 100,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    padding: 6,
  },
  profileSVG: {
    // paddingHorizontal: 15,
  },
  searchBar: {
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    flexDirection: "row",
    borderWidth: 0.6,
    borderColor: "#e6e6e6",
    marginBottom: 20,
    shadowColor: "#3D3D3D",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.14,
    shadowRadius: 5,
    elevation: 4,
  },
  searchText: {
    width: "100%",
    color: "#3D3D3D",
    fontFamily: "fontSemiBold",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    fontSize: 17,
  },
  vendorContainer: {
    width: "100%",
    paddingHorizontal: 10,
    // backgroundColor: "red"
  }
});
