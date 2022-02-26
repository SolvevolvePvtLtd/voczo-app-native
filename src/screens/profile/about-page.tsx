import React, { Component } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
} from "react-native";


import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import AngleRightIcon from "../../../assets/icons/angleRight.svg";

export default function AboutPage({ navigation }: any) {
    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.container}>
                <View style={styles.topContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        {/*// @ts-ignore */}
                        <BackNavigationIcon width={24} height={24} />
                    </TouchableOpacity >
                    <Text style={styles.AboutText} numberOfLines={1}>
                        About
                    </Text>
                </View>
                <View style={{ ...styles.dividerLine }}></View>
                <View style={styles.contentContainer}>
                    <TouchableOpacity style={styles.AboutPageView} onPress={() =>
                        navigation.navigate("WEBVIEW", { url: "https://solvevolve.com", title: "Privacy Policy" })}>
                        <Text style={styles.AboutPageText}>
                            Privacy Policy
                        </Text>
                        {/*// @ts-ignore */}
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity >
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView} onPress={() =>
                        navigation.navigate("WEBVIEW", { url: "https://solvevolve.com", title: "Terms and Conditions" })}>
                        <Text style={styles.AboutPageText}>
                            Terms and Conditions
                        </Text>
                        {/*// @ts-ignore */}
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView}>
                        <Text style={styles.AboutPageText}>
                            Liscences
                        </Text>
                        {/*// @ts-ignore */}
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView}>
                        <Text style={styles.AboutPageText}>
                            Contact Us
                        </Text>
                        {/*// @ts-ignore */}
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                </View>
            </View >
        </KeyboardAvoidingView >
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
    contentContainer: {
        flex: 1,
        flexDirection: "column",
        // backgroundColor: "#03B660",
        paddingStart: 20,
        paddingEnd: 20,
    },
    topContainer: {
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        // backgroundColor: "green",
        paddingStart: 20,
        paddingEnd: 20,
    },

    AboutText: {
        // color: "#3D3D3D",
        color: "#000",
        alignSelf: "center",
        fontFamily: "fontBold",
        fontSize: 22,
        marginLeft: 15,
    },
    AboutPageView: {
        height: 50,
        // backgroundColor: "red",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    AboutPageText: {
        color: "#000",
        fontFamily: "fontRegular",
        fontSize: 19,
    },
    dividerLine: {
        height: 1.5,
        // width: "100%",
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
    },
});


