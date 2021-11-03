import React from "react";
import shopList from "../../../data/shop-list.json";
import {
  StyleSheet,
  View,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView
} from "react-native";
import VendorCard from "../../components/main/vendor-card";
import BottomNavigation from "../../components/common/bottom-navigation";
import AddressSearch from "../../components/main/address-search";

export default function FoodList({ navigation }) {
  return (
    // <KeyboardAvoidingView
    //   style={styles.parentView}
    //   behavior={Platform.OS === "ios" ? "padding" : "height"}>
    <View style={styles.container}>
      <AddressSearch navigation={navigation} />
      <ScrollView style={styles.scrollView}>
        {shopList.map((shop, index) => {
          return (
            <VendorCard
              key={index}
              onClick={() => {
                navigation.navigate({ name: "FOOD_ITEM_LIST" });
              }}
              vendorName={shop.name}
              vendorImage={require("../../../assets/radomphoto.jpg")}
              vendorCuisine={shop.cuisine.toString().replace(",", ", ")}
              ratingText={shop.rating.toString()}
            />
          );
        })}
        <View style={styles.listEnding}></View>
      </ScrollView>
    </View>
    // </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parentView: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "white",
  },
  listEnding: {
    height: 100
  },
});
