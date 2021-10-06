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
            <Icon style={styles.ratingimage} width={iconDimension || 12} height={iconDimension || 12} />
            <Text style={styles.ratingNumberText}>{text}</Text>
        </View>

    )
};

const styles = StyleSheet.create({
    ratingComponent: {
        // width: 34,
        // height: 22,
        // backgroundColor: "rgba(20,182,27,0.1)",
        alignItems: "center",
        borderRadius: 6,
        flexDirection: "row-reverse",
        paddingHorizontal: 5,
        paddingVertical: 1,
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
        fontSize: 15,
        // marginRight: 1,
        color: "#bfbfbf",
    },
});