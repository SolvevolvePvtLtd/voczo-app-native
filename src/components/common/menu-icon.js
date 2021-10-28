import React from "react";
import {
    StyleSheet,
    View,
} from "react-native";

export default function MenuIcon({ Icon, iconDimension, backgroundColor, opacity }) {
    return (
        <View style={{
            ...styles.profileContentContainer,
            backgroundColor: backgroundColor || "#f2f2f2",
            opacity: opacity || 1,
        }}>
            <Icon width={iconDimension || 22} height={iconDimension || 22} />
        </View>
    )
};

const styles = StyleSheet.create({
    profileContentContainer: {
        height: "auto",
        width: "auto",
        padding: 8,
        borderRadius: 100,
    },
});