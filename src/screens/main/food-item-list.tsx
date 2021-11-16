import {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import React, { useCallback, useMemo, useRef, useState } from "react";

import Addicon from "../../../assets/icons/plus.svg";
import AngleDownIcon from "../../../assets/icons/angleDown.svg";
import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import BottomSheet from "@gorhom/bottom-sheet";
import CartBar from "../../components/cart/cart-bar";
import CartComponent from "../../components/cart/cart-component";
import Collapsible from "react-native-collapsible";
import CollapsibleAddressBook from "../../components/profile/collapsible-address-book";
import HeartIcon from "../../../assets/icons/HeartIcon.svg";
import LocationIcon from "../../../assets/icons/location.svg";
import PlaceOrder from "../../components/cart/place-order";
import SearchIcon from "../../../assets/icons/search.svg";
import SheetBackdrop from "../../components/common/sheet-backdrop";
import StarIcon from "../../../assets/icons/star.svg";
import SubstractIcon from "../../../assets/icons/minus.svg";
import VegIcon from "../../../assets/icons/VegetarianDiet.svg";
import { BottomSheetMethods } from "@gorhom/bottom-sheet/lib/typescript/types";

export default function FoodItemList({ navigation }: any) {
  const bottomSheetRef = useRef() as React.MutableRefObject<BottomSheetMethods>;
  const [collapsed, setCollapsed] = useState(true);
  const snapPoints = useMemo(() => ["80%"], []);
  const handleSheetChanges = useCallback((index) => {
    // console.log('handleSheetChanges', index);
  }, []);

  const openCartSheet = () => {
    // console.log("openCartSheet");
    bottomSheetRef.current?.expand();
  };

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        enableTouchThrough={true}
      />
    ),
    []
  );
  const collapseFunction = () => setCollapsed(!collapsed);

  return (
    <KeyboardAvoidingView
      style={styles.groceriesParentView}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            {/*// @ts-ignore */}
            <BackNavigationIcon width={24} height={24} />
          </TouchableOpacity>
          {/* <View style={styles.IconContainer}>
            <TouchableOpacity style={styles.SearchNavigationContainer}>
              <SearchIcon width={24} height={24} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.HeartNavigationContainer}>
              <HeartIcon width={24} height={24} />
            </TouchableOpacity>
          </View> */}
        </View>
        <View style={styles.shopDetailsContainer}>
          <View style={styles.shopDetailsParent}>
            <Text style={styles.vendorName}>Sharma Fast Foods</Text>
            <Text style={styles.vendorCuisine}>North Indian, Chinese</Text>
            <Text style={styles.vendorLocality}>Phagwara Locality, Punjab</Text>
          </View>
          <View style={styles.vendorRatingView}>
            {/*// @ts-ignore */}
            <StarIcon style={styles.ratingimage} width={14} height={14} />
            <Text style={styles.ratingText}>New</Text>
          </View>
        </View>
        <View style={styles.broadDividerLine} />
        <ScrollView>
          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>



          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>



          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>




          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>




          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>



          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>




          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>



          <View style={styles.itemListContainer}>
            <View style={styles.itemDetailsContainer}>
              {/*// @ts-ignore */}
              <VegIcon style={styles.dietTypeImage} width={20} height={20} />
              <Text style={styles.foodName} numberOfLines={2}>
                Double Paneer Cheese Burger Paneer
              </Text>
              <Text style={styles.foodCategory}>In Burger</Text>
              <Text style={styles.foodPrice}>₹135</Text>
              <Text style={styles.foodDetails}>
                Crispy Paneer Vegetable Patty is Handmade And Fresh, Topped With A
                Slice.
              </Text>
            </View>
            <View style={styles.foodSelectContainer}>
              <TouchableOpacity style={styles.foodImageContainer}>
                <Image
                  style={styles.foodImage}
                  source={require("../../../assets/food.jpg")}
                />
              </TouchableOpacity>
              <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                  {/*// @ts-ignore */}
                  <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>Add</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                  {/*// @ts-ignore */}
                  <Addicon width={16} height={16} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={styles.marginScrollView}></View>
        </ScrollView>
        <CartBar onCLick={openCartSheet} />
        <BottomSheet
          ref={bottomSheetRef}
          index={-1}
          snapPoints={snapPoints}
          onChange={handleSheetChanges}
          enablePanDownToClose={true}
          backdropComponent={renderBackdrop}>
          <TouchableOpacity
            style={styles.TopBarParent}
            onPress={() => collapseFunction()}>
            <View style={styles.locationDetailsParent}>
              <LocationIcon width={24} height={40} />
              <Text style={styles.DeliveryAtText}>Delivery at</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                Winners Apartment, Law Gate, Punjab Winners Apartment, Law Gate,
                Punjab
              </Text>
            </View>
            <AngleDownIcon width={24} height={40} />
          </TouchableOpacity>
          <View style={{ ...styles.dividerLine, marginBottom: 0 }}></View>
          <Collapsible collapsed={collapsed}>
            <CollapsibleAddressBook />
          </Collapsible>
          <View style={{ flex: 1 }}>
            <BottomSheetScrollView style={styles.scrollContentContainer}>
              <CartComponent navigation={navigation} />
              <View style={styles.marginScrollView}></View>
            </BottomSheetScrollView>
            <View style={styles.PlaceOrderParent}>
              <PlaceOrder />
            </View>
          </View>
        </BottomSheet>
      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  groceriesParentView: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    flexDirection: "column",
  },
  topContainer: {
    width: "100%",
    height: 50,
    paddingStart: 14,
    paddingEnd: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  IconContainer: {
    flexDirection: "row",
  },
  HeartNavigationContainer: {
    marginLeft: 20,
  },
  shopDetailsContainer: {
    height: "auto",
    width: "100%",
    paddingVertical: 8,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  shopDetailsParent: {
    height: "auto",
    width: "auto",
    backgroundColor: "transparent",
    justifyContent: "space-evenly",
  },
  vendorName: {
    color: "#3D3D3D",
    alignSelf: "flex-start",
    paddingBottom: 5,
    fontFamily: "fontBold",
    fontSize: 28,
  },
  vendorCuisine: {
    alignSelf: "flex-start",
    paddingBottom: 8,
    fontFamily: "fontSemiBold",
    fontSize: 17,
    color: "#6C6C6C",
  },
  vendorLocality: {
    alignSelf: "flex-start",
    paddingBottom: 8,
    fontFamily: "fontSemiBold",
    fontSize: 17,
    color: "#989898",
  },
  ratingParent: {
    height: 50,
    width: "100%",
    backgroundColor: "white",
  },
  vendorRatingView: {
    width: "auto",
    height: 21,
    marginTop: 4,
    backgroundColor: "rgba(20,182,27,0.1)",
    justifyContent: "center",
    borderRadius: 6,
    flexDirection: "row-reverse",
    paddingRight: 6,
    paddingLeft: 5,
    borderWidth: 1.2,
    borderColor: "#14B61B",
  },
  ratingimage: {
    alignSelf: "center",
    marginLeft: 2,
  },
  ratingText: {
    alignSelf: "center",
    fontFamily: "fontSemiBold",
    fontSize: 14,
    color: "#14B61B",
  },
  itemListContainer: {
    height: "auto",
    width: "100%",
    padding: 15,
    flexDirection: "row",
  },
  itemDetailsContainer: {
    width: "70%",
    flexDirection: "column",
    alignSelf: "flex-start",
    paddingEnd: 20,
  },
  dietTypeImage: {
    alignSelf: "flex-start",
  },
  foodName: {
    alignSelf: "flex-start",
    fontFamily: "fontBold",
    fontSize: 18,
    paddingTop: 4,
    color: "#000",
  },
  foodCategory: {
    alignSelf: "flex-start",
    fontFamily: "fontRegular",
    fontSize: 16,
    color: "#989898",
    paddingTop: 4,
  },
  foodPrice: {
    alignSelf: "flex-start",
    fontFamily: "fontSemiBold",
    fontSize: 19,
    color: "#000",
    paddingTop: 4,
  },
  foodDetails: {
    alignSelf: "flex-start",
    fontFamily: "fontRegular",
    fontSize: 13,
    color: "#000",
    textAlign: "auto",
    paddingTop: 4,
  },
  foodSelectContainer: {
    width: "30%",
    flexDirection: "column",
    alignItems: "center",
  },
  foodImageContainer: {
    aspectRatio: 1,
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
  },
  foodImage: {
    height: 108,
    width: "100%",
  },
  amountSelectContainer: {
    height: 30,
    width: "auto",
    borderWidth: 1.2,
    borderColor: "#14B61B",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    backgroundColor: "#14B61B",
    marginTop: -15,
    paddingHorizontal: 2,
  },
  increaseAmountView: {
    height: "auto",
    width: "auto",
    padding: 4,
  },
  decreaseAmountView: {
    height: "auto",
    width: "auto",
    padding: 4,
  },
  addAmountText: {
    alignSelf: "center",
    fontFamily: "fontBold",
    fontSize: 16,
    color: "#fff",
    paddingHorizontal: 5,
  },
  contentContainer: {
    alignItems: "center",
  },
  scrollContentContainer: {
    backgroundColor: "white",
  },
  marginScrollView: {
    backgroundColor: "transparent",
    height: Platform.OS === "ios" ? 150 : 150,
  },

  PlaceOrderParent: {
    width: "100%",
    backgroundColor: "#ffffff",
    // backgroundColor: "red",
    position: "absolute",
    bottom: 0,
    paddingBottom: Platform.OS === "ios" ? 0 : 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#f3f3f3",
    paddingHorizontal: 10,
  },

  TopBarParent: {
    height: "auto",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 12,
  },
  locationDetailsParent: {
    width: "85%",
    flexDirection: "row",
    alignItems: "center",
  },
  DeliveryAtText: {
    color: "#989898",
    fontFamily: "fontRegular",
    marginLeft: 4,
    fontSize: 16,
  },
  locationText: {
    color: "#3D3D3D",
    fontFamily: "fontSemiBold",
    fontSize: 16,
    marginLeft: 4,
    flexShrink: 1,
  },
  dividerLine: {
    height: 1,
    backgroundColor: "#f3f3f3",
    marginBottom: 15,
  },
  broadDividerLine: {
    height: 6,
    backgroundColor: "#f3f3f3",
    marginTop: 5,
  },
});
