import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
} from "react-native";
import React from "react";

import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";

export default function UseCoupons({ navigation }: any) {
    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.container}>
                <View style={styles.topContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        {/*// @ts-ignore */}
                        <BackNavigationIcon width={24} height={24} />
                    </TouchableOpacity>
                    <Text style={styles.UseCouponTitle} numberOfLines={1}>
                        Exciting Offers
                    </Text>
                </View>
                <View style={styles.dividerLine}></View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    container: {
        flex: 1,
        flexDirection: "column",
    },
    topContainer: {
        // width: "100%",
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 5,
        // backgroundColor: "green",
        paddingStart: 14,
        paddingEnd: 20,
    },
    UseCouponTitle: {
        color: "#000",
        // alignSelf: "flex-start",
        fontFamily: "fontBold",
        fontSize: 22,
        marginLeft: 15,
        alignSelf: "center",
    },
    dividerLine: {
        height: 1.5,
        // width: "100%",
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
        marginBottom: 5,
    },
});
