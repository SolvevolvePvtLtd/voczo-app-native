// import { StatusBar } from "expo-status-bar";
import React from "react";
import LocationIcon from "../../../assets/icons/location.svg";
import SearchIcon from "../../../assets/icons/search.svg";

import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import ProfileDefaultIcon from "../../../assets/icons/userProfile.svg";

export default function AddressSearch({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.addressBar}>
        <TouchableOpacity
          style={styles.addressContainer}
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
          <View style={styles.profileContainer}>
            <ProfileDefaultIcon
              width={22}
              height={22}
              style={styles.profileSVG}
            />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <SearchIcon width={22} height={22} />
        <TextInput
          style={styles.searchText}
          placeholder="Search Shops, food and groceries..."
          returnKeyType="done"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
  },
  addressBar: {
    width: "100%",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    paddingRight: 5,
  },
  locationTextBar: {
    width: "auto",
    // height: 30,
    marginLeft: 8,
    backgroundColor: "transparent",
    alignSelf: "center",
  },
  locationText: {
    color: "#3D3D3D",
    fontFamily: "fontSemiBold",
    fontSize: 17,
  },
  addressContainer: {
    backgroundColor: "transparent",
    justifyContent: "center",
    flexDirection: "row",
    alignSelf: "center",
  },
  profileContainer: {
    borderRadius: 100,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    padding: 6,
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
    marginBottom: 14,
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
});
