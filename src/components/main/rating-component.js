import React from "react";
import {
    StyleSheet,
    View,
    Text
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

export default function RatingComponent({
    Icon,
    iconDimension,
    backgroundColor,
    gap,
    index,
    isTouchable,
    fontSize,
    setRating
}) {
    return (
        <>
            {
                !isTouchable ?
                    <View style={{
                        ...styles.ratingComponent,
                        backgroundColor: backgroundColor || "#ffff", marginLeft: gap || 2
                    }}>
                        <Icon style={styles.ratingimage} width={iconDimension || 12} height={iconDimension || 12} />
                        <Text style={{ ...styles.ratingNumberText, fontSize: fontSize || 15 }}>{Number(index) + 1}</Text>
                    </View >
                    : <TouchableOpacity style={{
                        ...styles.ratingComponent,
                        backgroundColor: backgroundColor || "#ffff", marginLeft: gap || 2
                    }}
                        onPress={() => setRating(Number(index) + 1)}
                    >
                        <Icon style={styles.ratingimage} width={iconDimension || 12} height={iconDimension || 12} />
                        <Text style={{ ...styles.ratingNumberText, fontSize: fontSize || 15 }}>{Number(index) + 1}</Text>
                    </TouchableOpacity>}
        </>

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
        // fontSize: 15,
        // marginRight: 1,
        color: "#bfbfbf",
    },
});