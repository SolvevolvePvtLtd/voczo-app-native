import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
} from "react-native";

import LocationIcon from "../../../assets/icons/location.svg";
import MenuIcon from "../common/menu-icon";

export default function ExistingAddress() {
    return (
        <View style={styles.contentContainer}>
            <TouchableOpacity style={styles.existingAddressContainer}>
                <View style={styles.imageAddressContainer}>
                    <MenuIcon Icon={LocationIcon} />
                </View>
                <View style={styles.detailsAddressContainer}>
                    <Text style={styles.detailsAddressName} numberOfLines={1}>
                        Miraz Home
                    </Text>
                    <Text style={styles.detailsAddress} numberOfLines={2}>
                        Winners Appartment, Law Gate, LPU, Near Addiction Villa
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    contentContainer: {
        // flex: 1,
        flexDirection: "column",
        paddingStart: 20,
        paddingEnd: 20,
    },

    existingAddressContainer: {
        // width: "100%",
        flexDirection: "row",
        paddingVertical: 20,
        alignItems: "center",
        // marginVertical: 10,
        // backgroundColor: "green",
    },
    imageAddressContainer: {
        // width: "20%",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        // backgroundColor: "red",
        marginRight: 15,
    },
    detailsAddressContainer: {
        // width: "70%",
        justifyContent: "flex-start",
        flexShrink: 1,
        paddingEnd: 10,
    },
    detailsAddressName: {
        color: "#000",
        fontFamily: "fontSemiBold",
        fontSize: 18,
        paddingBottom: 4,
    },
    detailsAddress: {
        color: "#000",
        fontFamily: "fontRegular",
        fontSize: 15,
    },
    menuIconParent: {
        justifyContent: "flex-end",
        flexDirection: "row",
    },
    menuIconVerticalContainer: {
        padding: 10,
    },
});