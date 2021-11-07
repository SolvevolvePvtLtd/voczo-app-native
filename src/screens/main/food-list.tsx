import React from "react";
import shopList from "../../../data/shop-list.json";
import {
  StyleSheet,
  View,
  ScrollView,
} from "react-native";
import VendorCard from "../../components/main/vendor-card";
import AddressSearch from "../../components/main/address-search";

export default function FoodList({ navigation }: any) {
  return (
    <View style={styles.container}>
      <AddressSearch navigation={navigation} />
      <ScrollView>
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
