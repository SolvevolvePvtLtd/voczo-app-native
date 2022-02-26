import { StyleSheet, View, Text, Platform } from "react-native";
import React from "react";
import CartIcon from "../../../assets/icons/cart.svg";
import { TouchableOpacity } from "@gorhom/bottom-sheet";
import { BlurView } from 'expo-blur';


export default function CartBar({ onCLick }: { onCLick: () => void }) {
  var itemCount = 3;

  return (
    <View style={styles.container}>
      <View style={styles.CartParent}>
        <TouchableOpacity style={styles.CartParentTouchable} onPress={onCLick}>
          <View style={styles.ItemDetailsParent}>
            <Text style={styles.TextStyle}>{itemCount} Items</Text>
            <View style={styles.VerticalDividerLine}></View>
            <Text style={styles.TextStyle}>₹ 200</Text>
          </View>
          <View style={styles.ViewCartParent}>
            <Text style={styles.TextStyle}>VIEW CART</Text>
            {/*// @ts-ignore */}
            <CartIcon style={styles.CartIcon} width={21} height={21} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    // paddingVertical: 20,
    paddingTop: 20,
    paddingBottom: Platform.OS === "ios" ? 0 : 20,
    paddingHorizontal: 20,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#f3f3f3",
  },
  CartParent: {
    backgroundColor: "#14B61B",
    justifyContent: "space-between",
    borderRadius: 12,
  },
  CartParentTouchable: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  ItemDetailsParent: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  VerticalDividerLine: {
    height: 5,
    width: 5,
    backgroundColor: "white",
    marginHorizontal: 10,
    borderRadius: 100,
  },
  TextStyle: {
    color: "#fff",
    fontFamily: "fontBold",
    fontSize: 23,
  },
  ViewCartParent: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  CartIcon: {
    marginLeft: 10,
  },
});
