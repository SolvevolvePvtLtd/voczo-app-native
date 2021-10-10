import React from "react";
import shopList from "../../../data/shop-list.json";
import {
  StyleSheet,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import VendorCard from "../../components/main/vendor-card";
import BottomNavigation from "../../components/common/bottom-navigation";
import AddressSearch from "../../components/main/address-search";

export default function FoodList({ navigation }) {
  return (
    <View style={styles.parent}>
      <SafeAreaView style={styles.safeArea}>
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
  safeArea: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
    flexDirection: "column",
    backgroundColor: "white",
  },
  listEnding: {
    height: 100
  },
});
