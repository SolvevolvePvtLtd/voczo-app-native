import React from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
} from "react-native";

import VegIcon from "../../../assets/icons/VegetarianDiet.svg";
import NonVegIcon from "../../../assets/icons/NonVegetarianDiet.svg";
import SubstractIcon from "../../../assets/icons/minus.svg";
import Addicon from "../../../assets/icons/plus.svg";

export default function CartItem({ onCLick }) {
    return (
        <View style={styles.CartItemParent}>
            <View style={styles.FoodDetailsParent}>
                <VegIcon style={{ alignSelf: "flex-start", marginTop: 2, }} width={20} height={20} />
                <View style={styles.FoodDetailsView}>
                    <Text style={styles.FoodDetailsText} numberOfLines={3}>
                        Chana Poori
                    </Text>
                    <Text style={styles.FoodDetailsText}>
                        ₹200
                    </Text>
                </View>
            </View>
            <View style={styles.amountSelectContainer}>
                <TouchableOpacity style={styles.decreaseAmountView}>
                    <SubstractIcon width={16} height={16} />
                </TouchableOpacity>
                <Text style={styles.addAmountText}>1</Text>
                <TouchableOpacity style={styles.increaseAmountView}>
                    <Addicon width={16} height={16} />
                </TouchableOpacity>
            </View>

        </View >
    )
};

const styles = StyleSheet.create({
    CartItemParent: {
        // width: "100%",
        height: "auto",
        // backgroundColor: "pink",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    FoodDetailsParent: {
        // width: "80%",
        flexDirection: "row",
        // backgroundColor: "green",
        alignItems: "center",
        flex: 1,
    },
    FoodDetailsView: {
        // backgroundColor: "red",
        marginLeft: 8,
        marginRight: 16,
        flexShrink: 1,
    },
    FoodDetailsText: {
        fontFamily: "fontSemiBold",
        fontSize: 18,
        marginBottom: 3,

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

});