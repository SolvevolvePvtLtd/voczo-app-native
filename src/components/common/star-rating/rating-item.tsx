import React from "react";
import {
    StyleSheet,
    View,
    Text
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import StarDefaultIcon from "../../../../assets/icons/star-default.svg";

interface RatingItemProps {
    iconDimension?: number;
    backgroundColor?: string;
    gap?: number;
    index: number;
    isTouchable: boolean;
    fontSize?: number;
    setRating: (rating: number) => void;
}

export default function RatingItem({
    iconDimension = 12,
    backgroundColor = "#fff",
    gap = 2,
    index,
    isTouchable,
    fontSize = 15,
    setRating,
}: RatingItemProps) {
    return (
        <>
            {
                !isTouchable ?
                    <View style={{
                        ...styles.ratingComponent,
                        backgroundColor: backgroundColor, marginLeft: gap
                    }}>
                        {/*// @ts-ignore */}
                        <StarDefaultIcon style={styles.ratingimage} width={iconDimension} height={iconDimension} />
                        <Text style={{ ...styles.ratingNumberText, fontSize: fontSize }}>{Number(index) + 1}</Text>
                    </View >
                    : <TouchableOpacity style={{
                        ...styles.ratingComponent,
                        backgroundColor: backgroundColor, marginLeft: gap
                    }}
                        onPress={() => setRating ? setRating(Number(index) + 1) : null}
                    >
                        {/*// @ts-ignore */}
                        <StarDefaultIcon style={styles.ratingimage} width={iconDimension} height={iconDimension} />
                        <Text style={{ ...styles.ratingNumberText, fontSize: fontSize }}>{Number(index) + 1}</Text>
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