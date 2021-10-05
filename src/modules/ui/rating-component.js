import React from "react";
import {
    StyleSheet,
    View,
    Text
} from "react-native";

export default function RatingComponent({ Icon, iconDimension, backgroundColor, text }) {
    return (
        <View style={{
            ...styles.ratingComponent,
            backgroundColor: backgroundColor || "#ffff"
        }}>
            <Icon width={iconDimension || 13.5} height={iconDimension || 13.5} />
            <Text style={styles.ratingNumberText}>{text}</Text>
        </View>

    )
};

const styles = StyleSheet.create({
    ratingComponent: {
        width: 34,
        height: 22,
        // backgroundColor: "rgba(20,182,27,0.1)",
        alignItems: "center",
        borderRadius: 6,
        flexDirection: "row-reverse",
        padding: 6,
        borderWidth: 1,
        borderColor: "#d9d9d9",
        marginLeft: 2,
    },
    ratingimage: {
        alignSelf: "center",
        marginLeft: 2,
        // backgroundColor: "yellow",
    },
    ratingNumberText: {
        alignSelf: "center",
        fontFamily: "fontSemiBold",
        fontSize: 17,
        // marginRight: 1,
        color: "#bfbfbf",
    },
});