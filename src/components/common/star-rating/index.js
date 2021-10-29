import React from "react";
import {
    StyleSheet,
    View,
    Text
} from "react-native";
import RatingItem from "./rating-item";


export default function StarRating({
    iconDimension,
    backgroundColor,
    gap,
    index,
    ratingCount = 5,
    fontSize,
    setRating,
    title
}) {
    return (
        <>
            {title ? <Text style={styles.startRatingTitle} >{title}</Text> : null}
            <View style={{ flexDirection: "row" }}>
                {
                    Array.from(Array(ratingCount).keys()).map((_, index) => {
                        return (
                            <RatingItem
                                key={index}
                                iconDimension={iconDimension || 12}
                                isTouchable={true}
                                fontSize={20}
                                gap={6}
                                index={index}
                                setRating={setRating}
                                title={"Rate the delivery experience"} />
                        )
                    })
                }
            </View>
        </>

    )
};

const styles = StyleSheet.create({
    startRatingTitle: {
        fontFamily: "fontSemiBold",
        fontSize: 20,
        marginTop: 20,
        marginBottom: 10,
    },
});
