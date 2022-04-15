import React from "react";
import { StyleSheet, View, TouchableOpacity, TextInput, Text } from "react-native";
import CartItem from "./cart-item";
import AddInstructionIcon from "../../../assets/icons/instruction-edit.svg";
// import { TextInput } from "react-native-gesture-handler";
import UseCouponIcon from "../../../assets/icons/discount-solid.svg";
import AngleRightBlackIcon from "../../../assets/icons/angle-right-black.svg";
import AngleRightIcon from "../../../assets/icons/angle-right.svg";


export default function CartComponent({ navigation }: any) {
  // const [text, setText] = React.useState('');
  // const keyboardVerticalOffset = Platform.OS === 'ios' ? 40 : 0


  return (

    <View style={styles.ParentContainer}>
      <View style={styles.CartParent}>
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
            fontFamily: "fontSemiBold",
            marginLeft: 6,
            fontSize: 16,
          }}
          placeholder="Add cooking instruction (optional)"
          returnKeyType="done"
        />
      </View>
      <View style={styles.broadDividerLine} />
      <TouchableOpacity style={styles.CouponsParent}
        onPress={() => navigation.navigate({ name: "USE_COUPONS" })}>
        <View style={styles.UseCouponsParent}>
          <UseCouponIcon width={22} height={22} />
          <Text style={{
            fontFamily: "fontSemiBold",
            marginLeft: 8,
            fontSize: 18.5,
            color: "#14B61B",
          }}>Use coupons</Text>
        </View>
        <AngleRightIcon width={22} height={22} />
      </TouchableOpacity>
      <View style={styles.broadDividerLine} />
      <View style={styles.billParent}>
        <View style={styles.billChild}>
          <Text style={styles.billChildText}>Item Total</Text>
          <Text style={styles.billChildText}>₹439.00</Text>
        </View>
        <View style={styles.billChild}>
          <Text style={styles.billChildText}>Delivery Fee</Text>
          <Text style={{ ...styles.billChildText, textDecorationLine: 'line-through', color: "#14B61B", textDecorationStyle: 'solid' }}>₹20.00</Text>
        </View>
        <View style={styles.billChild}>
          <Text style={styles.billChildText}>Taxes</Text>
          <Text style={styles.billChildText}>₹8.70</Text>
        </View>
        <View style={{ ...styles.billChild, marginTop: 2 }}>
          <Text style={{ ...styles.billChildText, fontFamily: "fontSemiBold", fontSize: 19 }}>Grand Total</Text>
          <Text style={{ ...styles.billChildText, fontFamily: "fontSemiBold", fontSize: 19 }}>₹447.70</Text>
        </View>
      </View>
      <View style={styles.broadDividerLine} />
      <Text style={{ paddingHorizontal: 12, fontFamily: "fontRegular", color: "#14B61B", marginTop: 12, fontSize: 14 }}>
        Cancellation of orders once placed, will incur 100% cancellation charge.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ParentContainer: {
    // height: "100%",
    // width: "100%",
    // backgroundColor: "pink",
    // paddingBottom: 20,
  },
  CartParent: {
    // backgroundColor: "pink",
  },

  broadDividerLine: {
    height: 6,
    backgroundColor: "#f3f3f3",
    // opacity: 0.07,
  },
  dividerLine: {
    height: 1.5,
    backgroundColor: "#3D3D3D",
    opacity: 0.07,
  },
  addCookingInstructionParent: {
    // height: 40,
    // backgroundColor: "green",
    alignItems: "center",
    marginHorizontal: 12,
    marginVertical: 12,
    flexDirection: "row",

  },
  CouponsParent: {
    // height: 40,
    // width: "100%",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  UseCouponsParent: {
    // backgroundColor: "red",
    flexDirection: "row",
    alignItems: "center",
    // marginLeft: 12,
  },
  billParent: {
    width: "100%",
    paddingVertical: 8,

    // backgroundColor: "red"

  },
  billChild: {
    width: "100%",
    // height: 20,
    // backgroundColor: "yellow",
    // marginBottom: 3,
    paddingVertical: 3,
    paddingHorizontal: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  billChildText: {
    fontFamily: "fontRegular",
    fontSize: 17,
  },
});
