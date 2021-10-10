import React, { Component } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    SafeAreaView,
    Alert,
} from "react-native";
import { WebView } from 'react-native-webview';


import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import AngleRightIcon from "../../../assets/icons/angleRight.svg";

export default function AboutPage({ navigation }) {
    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <SafeAreaView style={styles.container}>
                <View style={styles.topContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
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
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity >
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView} onPress={() =>
                        navigation.navigate("WEBVIEW", { url: "https://solvevolve.com", title: "Terms and Conditions" })}>
                        <Text style={styles.AboutPageText}>
                            Terms and Conditions
                        </Text>
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView}>
                        <Text style={styles.AboutPageText}>
                            Liscences
                        </Text>
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                    <TouchableOpacity style={styles.AboutPageView}>
                        <Text style={styles.AboutPageText}>
                            Contact Us
                        </Text>
                        <AngleRightIcon width={22} height={22} />
                    </TouchableOpacity>
                    <View style={styles.dividerLine}></View>
                </View>
            </SafeAreaView >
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
        marginTop: StatusBar.currentHeight,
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
        // width: "100%",
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        // backgroundColor: "green",
        // marginBottom: 15,
        flexDirection: "row",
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
        flexDirection: "row",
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


