import React from "react";
import {
    StyleSheet,
    View,
    Text,
    TextInput
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import MenuIcon from "./menu-icon";
import RatingOne from "../../../assets/icons/RatingOne.svg";
import RatingTwo from "../../../assets/icons/RatingTwo.svg";
import RatingThree from "../../../assets/icons/RatingThree.svg";
import RatingFour from "../../../assets/icons/RatingFour.svg";
import RatingFive from "../../../assets/icons/RatingFive.svg";

interface SmilyRatingProps {
    title: string;
    subtitle: string;
    backgroundColor?: string;
    fontSize?: number;
    setRating?: (rating: number) => void;
}

export default function SmilyRating({
    backgroundColor,
    fontSize,
    setRating,
    title,
    subtitle
}: SmilyRatingProps) {

    const [rating, setRatingState] = React.useState(0);

    return (
        <>
            {
                <View style={styles.ratingParent}>
                    <Text style={styles.ratingTitle}>{title}</Text>
                    <Text style={styles.ratingSubTitle}>{subtitle}</Text>
                    <View style={styles.ratingContainer}>
                        <TouchableOpacity style={styles.rating} onPress={() => {
                            setRatingState(1);
                            setRating ? setRating(1) : null;
                        }}>
                            {/*// @ts-ignore */}
                            <MenuIcon Icon={RatingOne} iconDimension={40} padding={10}
                                backgroundColor={rating === 1 ? "rgb(255,99,71)" : null} />
                            <Text style={styles.ratingIconTitle}>Terrible</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.rating} onPress={() => {
                            setRatingState(2);
                            setRating ? setRating(2) : null;
                        }}>
                            {/*// @ts-ignore */}
                            <MenuIcon Icon={RatingTwo} iconDimension={40} padding={10}
                                backgroundColor={rating === 2 ? "rgb(255,244,79)" : null} />
                            <Text style={styles.ratingIconTitle}>Bad</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.rating} onPress={() => {
                            setRatingState(3);
                            setRating ? setRating(3) : null;
                        }}>
                            {/*// @ts-ignore */}
                            <MenuIcon Icon={RatingThree} iconDimension={40} padding={10}
                                backgroundColor={rating === 3 ? "rgb(255,244,79)" : null} />
                            <Text style={styles.ratingIconTitle}>Meh</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.rating} onPress={() => {
                            setRatingState(4);
                            setRating ? setRating(4) : null;
                        }}>
                            {/*// @ts-ignore */}
                            <MenuIcon Icon={RatingFour} iconDimension={40} padding={10}
                                backgroundColor={rating === 4 ? "#14B61B" : null} />
                            <Text style={styles.ratingIconTitle}>Good</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.rating} onPress={() => {
                            setRatingState(5);
                            setRating ? setRating(5) : null;
                        }}>
                            {/*// @ts-ignore */}
                            <MenuIcon Icon={RatingFive} iconDimension={40} padding={10}
                                backgroundColor={rating === 5 ? "#14B61B" : null} />
                            <Text style={styles.ratingIconTitle}>Awesome</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            }
        </>

    )
};

const styles = StyleSheet.create({
    ratingParent: {
        // height: 50,
        // width: "100%",
        // backgroundColor: 'green',
        marginTop: 15,
        marginBottom: 25,

    },
    ratingTitle: {
        fontSize: 28,
        fontFamily: "fontBold"
    },
    ratingSubTitle: {
        fontSize: 18,
        fontFamily: "fontRegular",
        marginTop: 2,
        color: "#989898",
    },
    ratingContainer: {
        // height: 100,
        width: "100%",
        marginTop: 20,
        // backgroundColor: 'green',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rating: {
        // backgroundColor: 'yellow',
        flexDirection: 'column',
        alignItems: 'center',
        // marginRight: 10,
    },
    ratingIconTitle: {
        fontSize: 14,
        fontFamily: "fontSemiBold",
        marginTop: 4,
        color: "#b2b2b2",
    },

});