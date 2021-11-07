import React from "react";
import {
    StyleSheet,
    View,
    Text
} from "react-native";
import RatingItem from "./rating-item";

interface StarRatingProps {
    title: string;
    backgroundColor?: string;
    iconDimension?: number;
    gap?: number;
    index?: number;
    ratingCount?: number;
    fontSize?: number;
    setRating: (rating: number) => void;
}

export default function StarRating({
    title,
    backgroundColor,
    gap,
    index,
    fontSize,
    setRating,
    iconDimension = 12,
    ratingCount = 5,
}: StarRatingProps) {
    return (
        <>
            {title ? <Text style={styles.startRatingTitle} >{title}</Text> : null}
            <View style={{ flexDirection: "row" }}>
                {
                    Array.from(Array(ratingCount).keys()).map((_, index) => {
                        return (
                            <RatingItem
                                key={index}
                                iconDimension={iconDimension}
                                isTouchable={true}
                                fontSize={20}
                                gap={6}
                                index={index}
                                setRating={setRating} />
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
