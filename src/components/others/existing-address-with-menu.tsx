import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
} from "react-native";

import LocationIcon from "../../../assets/icons/location.svg";
import MenuIcon from "../../components/common/menu-icon"
import MenuVertical from "../../../assets/icons/menu-vertical.svg"


export default function ExistingAddressWithMenu({ navigation }: any) {
    return (
        <View style={styles.existingAddressContainer}>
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
            <View style={styles.menuIconParent}>
                <TouchableOpacity style={styles.menuIconVerticalContainer}>
                    {/*// @ts-ignore */}
                    <MenuVertical width={17} height={17} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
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
        // backgroundColor: "pink",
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
        // backgroundColor: "red",

    },
});


