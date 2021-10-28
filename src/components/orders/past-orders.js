import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Image,
} from "react-native";

import StarDefaultIcon from "../../../assets/icons/starDefault.svg";
import WriteReview from "../../../assets/icons/edit.svg";
import RatingComponent from "../main/rating-component";

export default function PastOrders({ navigation }) {
    return (
        <View style={styles.ordersParent}>
            <View style={styles.topParent}>
                <TouchableOpacity style={styles.shopDetailsParent}>
                    <View style={styles.shopImageParent}>
                        <Image style={styles.shopImage}
                            source={require("../../../assets/food.jpg")}
                        />
                    </View>
                    <View style={styles.shopNameDetailsParent}>
                        <Text style={styles.shopNameText} numberOfLines={1}>
                            Get Together Get Together Get Together
                        </Text>
                        <Text style={styles.shopLocalityText} numberOfLines={1}>
                            Phagwara Locality, Punjab
                        </Text>
                    </View>
                </TouchableOpacity>
                <View style={styles.orderAmountParent}>
                    <Text style={styles.orderAmount} numberOfLines={1}>
                        ₹499.00
                    </Text>
                </View>
            </View>
            <View style={styles.dividerLine}></View>
            <TouchableOpacity style={styles.orderDetailsParent}>
                <View style={styles.deliveryStatusParent}>
                    <Text style={styles.deliveryStatusText} numberOfLines={1}>
                        Delivered
                    </Text>
                </View>
                <Text style={styles.orderDetailsTitleText} numberOfLines={1}>
                    ITEMS
                </Text>
                <Text style={styles.orderDetailsContentText} numberOfLines={2}>
                    1 * Kadai Paneer, 1 * Egg Curry, 5 * Butter Tandoori Roti, 1 * Chana, 1 * Mineral Water
                </Text>
                <Text style={styles.orderDetailsTitleText} numberOfLines={1}>
                    ORDERED ON
                </Text>
                <Text style={styles.orderDetailsContentText} numberOfLines={2}>
                    30 Sep 2021 at 11:08 AM
                </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomParent} onPress={() => {
                console.log("clickclick");
                navigation.navigate({ name: "ORDER_RATING" });
            }}>
                <View style={styles.ratingParent}>
                    <Text style={styles.ratingText} numberOfLines={1}>
                        Rate Order
                    </Text>
                    <View style={styles.ratingParentView}>
                        <RatingComponent Icon={StarDefaultIcon} text={1} />
                        <RatingComponent Icon={StarDefaultIcon} text={2} />
                        <RatingComponent Icon={StarDefaultIcon} text={3} />
                        <RatingComponent Icon={StarDefaultIcon} text={4} />
                        <RatingComponent Icon={StarDefaultIcon} text={5} />
                    </View>
                </View>
                <View style={styles.writeReviewparent}>
                    <WriteReview width={13.5} height={13.5} />
                    <Text style={styles.writeReviewText} numberOfLines={1}>
                        Write a Review
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    ordersParent: {
        // height: 200,
        width: "100%",
        backgroundColor: "white",
        overflow: "hidden",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#e6e6e6",
        shadowColor: "#3D3D3D",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.14,
        shadowRadius: 5,
        elevation: 4,
        marginBottom: 20,
    },
    topParent: {
        // height: "auto",
        // backgroundColor: "pink",
        flexDirection: "row",
        // marginVertical: 5,
        justifyContent: "space-between",
    },
    shopDetailsParent: {
        height: "100%",
        width: "70%",
        // backgroundColor: "green",
        flexDirection: "row",
    },
    shopImageParent: {
        height: 80,
        // width: "30%",
        aspectRatio: 1,
        padding: 12,
        // backgroundColor: "grey",
    },
    shopImage: {
        height: "100%",
        width: "100%",
        // resizeMode: "stretch",
        borderRadius: 4,
    },
    shopNameDetailsParent: {
        // height: "100%",
        width: "75%",
        // backgroundColor: "yellow",
        // paddingLeft: 10,
        justifyContent: "center",
    },
    shopNameText: {
        // color: "#14B61B",
        fontFamily: "fontSemiBold",
        fontSize: 18,
    },
    shopLocalityText: {
        alignSelf: "flex-start",
        fontFamily: "fontRegular",
        fontSize: 15,
        color: "#989898",
    },
    orderAmountParent: {
        // height: "100%",
        // width: "auto",
        justifyContent: "center",
        // backgroundColor: "orange",
        padding: 12,
    },
    orderAmount: {
        fontFamily: "fontSemiBold",
        fontSize: 18,
    },
    dividerLine: {
        height: 1,
        backgroundColor: "#e6e6e6",
        // opacity: 0.07,
    },
    orderDetailsParent: {
        height: "auto",
        width: "100%",
        // backgroundColor: "red",
        paddingHorizontal: 12,
        flexDirection: "column",
        paddingVertical: 8,
    },
    deliveryStatusParent: {
        width: "auto",
        // height: 21,
        backgroundColor: "rgba(20,182,27,0.1)",
        justifyContent: "center",
        alignSelf: "flex-start",
        // padding: 4,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 3,

    },
    deliveryStatusText: {
        alignSelf: "center",
        fontFamily: "fontSemiBold",
        fontSize: 14,
        color: "#14B61B",
        // backgroundColor: "red",
        // margin: "0 12",
    },
    orderDetailsTitleText: {
        fontFamily: "fontRegular",
        fontSize: 13.5,
        color: "#989898",
        marginTop: 8,
    },
    orderDetailsContentText: {
        fontFamily: "fontSemiBold",
        fontSize: 13.5,
        marginBottom: 4,
    },
    bottomParent: {
        height: "auto",
        width: "100%",
        backgroundColor: "#f8f8f8",
        flexDirection: "row",
        borderBottomLeftRadius: 4,
        borderBottomRightRadius: 4,
        justifyContent: "space-between",
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    ratingParent: {
        width: "auto",
        // backgroundColor: "yellow",
        flexDirection: "column",

        justifyContent: "center",
    },
    ratingText: {
        fontFamily: "fontRegular",
        fontSize: 16,
        color: "#14B61B",
        marginBottom: 3,
    },

    ratingParentView: {
        flexDirection: "row",
        // backgroundColor: "green",
    },

    writeReviewparent: {
        height: "auto",
        flexDirection: "row",
        alignItems: "center",
    },
    writeReviewText: {
        fontFamily: "fontRegular",
        fontSize: 17,
        color: "#14B61B",
        paddingLeft: 5,
    },
});
