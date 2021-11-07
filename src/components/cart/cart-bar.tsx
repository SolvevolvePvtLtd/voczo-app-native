import { StyleSheet, View, Text, Platform } from "react-native";
import React from "react";
import CartIcon from "../../../assets/icons/cart.svg";
import { TouchableOpacity } from "@gorhom/bottom-sheet";

export default function CartBar({ onCLick }: { onCLick: () => void }) {
  var itemCount = 3;

  return (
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
  );
}

const styles = StyleSheet.create({
  CartParent: {
    width: "100%",
    backgroundColor: "#14B61B",
    position: "absolute",
    bottom: 0,
    justifyContent: "space-between",
    // backgroundColor: "red",
  },
  CartParentTouchable: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
  },
  ItemDetailsParent: {
    height: "100%",
    // backgroundColor: "red",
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
    height: "100%",
    width: "auto",
    // backgroundColor: "yellow",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  CartIcon: {
    marginLeft: 10,
  },
});
