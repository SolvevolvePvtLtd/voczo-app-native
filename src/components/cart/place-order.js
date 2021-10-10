import React from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
} from "react-native";
import AngleDownIconColored from "../../../assets/icons/angleDownColored.svg";

export default function PlaceOrder({ onCLick }) {
    return (
        <View style={styles.ParentContainer}>
            <View style={styles.TotalAmount}>
                <Text style={{
                    fontFamily: "fontSemiBold",
                    fontSize: 22,
                }}>₹365</Text>
                <TouchableOpacity style={styles.DetailedBillView}>
                    <Text style={{
                        fontFamily: "fontSemiBold",
                        fontSize: 17, color: "#14B61B"
                    }}>View Detailed Bill</Text>
                    <AngleDownIconColored width={24} height={24} />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.MakePaymentView}>
                <Text style={{ ...styles.TextStyle, color: "#ffff" }}>PAY NOW</Text>
            </TouchableOpacity>
        </View >
    )
};

const styles = StyleSheet.create({
    ParentContainer: {
        height: "auto",
        // backgroundColor: "pink",
        flexDirection: "row",
        borderRadius: 12,
        marginHorizontal: 10,
        overflow: "hidden",
    },
    TotalAmount: {
        width: "50%",
        height: "100%",
        backgroundColor: "#f3f3f3",
        alignContent: "center",
        paddingLeft: 12,
        paddingVertical: 8,
    },
    TextStyle: {
        fontFamily: "fontSemiBold",
        fontSize: 19,
    },
    DetailedBillView: {
        flexDirection: "row",
        // backgroundColor: "yellow",
        alignItems: "center",
    },
    MakePaymentView: {
        width: "50%",
        height: "100%",
        backgroundColor: "#14B61B",
        justifyContent: "center",
        alignItems: "center",
    },
});