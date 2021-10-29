import React from "react";
import {
    StyleSheet,
    View,
} from "react-native";

export default function MenuIcon({ Icon, iconDimension, backgroundColor, opacity, padding }) {
    return (
        <View style={{
            ...styles.profileContentContainer,
            backgroundColor: backgroundColor || "#f2f2f2",
            opacity: opacity || 1,
            padding: padding || 8,

        }}>
            <Icon width={iconDimension || 22} height={iconDimension || 22} />
        </View>
    )
};

const styles = StyleSheet.create({
    profileContentContainer: {
        borderRadius: 100,
        alignItems: "center",
    },
});