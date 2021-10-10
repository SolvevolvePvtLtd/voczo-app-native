import React, { Component } from 'react';
import { WebView } from 'react-native-webview';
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
import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";

export default function OpenUrl({ route, navigation }) {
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
                        {route.params.title}
                    </Text>
                </View>
                <View style={styles.dividerLine}></View>
                <WebView source={{ uri: route.params.url }} />
                {/* { height: "100%", width: "100%" } */}
            </SafeAreaView>
        </KeyboardAvoidingView>
    )
};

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
    dividerLine: {
        height: 1.5,
        // width: "100%",
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
    },
});