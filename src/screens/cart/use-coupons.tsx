import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    TextInput,
} from "react-native";
import React from "react";

import BackNavigationIcon from "../../../assets/icons/back-navigation-icon.svg";
import OffersCard from "../../components/common/offers-card";
import { ScrollView } from "react-native-gesture-handler";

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
                        Use Coupons
                    </Text>
                </View>
                <View style={styles.dividerLine}></View>

                <View style={styles.EnterCouponParent}>
                    <TextInput
                        style={{
                            fontFamily: "fontSemiBold",
                            fontSize: 18,
                            textAlignVertical: "center",
                            // backgroundColor: "red"
                        }}
                        placeholder="Enter Coupon Code"
                        returnKeyType="done"
                        maxLength={15}
                        autoCapitalize="characters"

                    />
                    <TouchableOpacity style={styles.ApplyButton}>
                        <Text style={styles.ApplyButtonText}>APPLY</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ ...styles.dividerLine, marginHorizontal: 20, marginTop: 5, }}></View>
                <View style={{ ...styles.broadDividerLine, marginTop: 20, justifyContent: "center", paddingLeft: 20, paddingVertical: 22 }}>
                    <Text style={{ fontFamily: "fontSemiBold", fontSize: 19, color: "#626262" }}>
                        Available Coupons
                    </Text>
                </View>
                <ScrollView>
                    <OffersCard />
                    <View style={styles.broadDividerLine}></View>
                    <OffersCard />
                    <View style={styles.broadDividerLine}></View>
                    <OffersCard />
                    <View style={styles.broadDividerLine}></View>
                    <OffersCard />
                    <View style={styles.broadDividerLine}></View>
                    <OffersCard />
                    <View style={styles.marginScrollView}></View>
                </ScrollView>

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
        // flex: 1,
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
    broadDividerLine: {
        height: 6,
        backgroundColor: "#f3f3f3",
        // opacity: 0.07,
    },
    EnterCouponParent: {
        // width: "100%",
        // height: 50,
        // backgroundColor: "red",
        marginTop: 20,
        marginHorizontal: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    ApplyButton: {
        paddingLeft: 10,
    },
    ApplyButtonText: {
        fontFamily: "fontSemiBold",
        fontSize: 14,
        color: "#14B61B"
    },
    marginScrollView: {
        backgroundColor: "transparent",
        height: Platform.OS === "ios" ? 250 : 250,
    },
});
