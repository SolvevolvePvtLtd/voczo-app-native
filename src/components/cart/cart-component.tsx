import React from "react";
import { StyleSheet, View } from "react-native";
import CartItem from "./cart-item";
import AddInstructionIcon from "../../../assets/icons/instructionEdit.svg";
import { TextInput } from "react-native-gesture-handler";

export default function CartComponent() {
  // const [text, setText] = React.useState('');

  return (
    <View style={styles.ParentContainer}>
      <View style={styles.CartParent}>
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
      </View>
      <View style={styles.broadDividerLine} />
      <View style={styles.addCookingInstructionParent}>
        {/*// @ts-ignore */}
        <AddInstructionIcon style={{ marginRight: 4 }} width={23} height={23} />
        <TextInput
          style={{
            width: "100%",
            fontFamily: "fontRegular",
            marginLeft: 10,
            fontSize: 16,
          }}
          placeholder="Add cooking instruction (optional)"
          returnKeyType="done"
        />
      </View>
      <View style={styles.broadDividerLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  ParentContainer: {
    // height: "100%",
    // width: "100%",
    // backgroundColor: "pink",
  },
  CartParent: {
    // backgroundColor: "pink",
    height: "auto",
  },

  broadDividerLine: {
    height: 6,
    backgroundColor: "#f3f3f3",
    // opacity: 0.07,
  },
  addCookingInstructionParent: {
    height: 40,
    // backgroundColor: "green",
    alignItems: "center",
    marginHorizontal: 12,
    marginVertical: 6,
    flexDirection: "row",
  },
});
