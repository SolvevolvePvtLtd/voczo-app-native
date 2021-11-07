import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Image,
} from "react-native";

import PropTypes, { InferProps } from "prop-types";
import OrderAcceptedIcon from "../../../assets/icons/OrderAccepted.svg";
import PreparingOrderIcon from "../../../assets/icons/PreparingOrder.svg";
import ThreeDotsIcon from "../../../assets/icons/ThreeDots.svg";
import OutForDeliveryIcon from "../../../assets/icons/OutForDelivery.svg";
import DeliveredIcon from "../../../assets/icons/DeliveredIcon.svg";
import MenuIcon from "../common/menu-icon";

export default function CurrentOrderItem(
    props: InferProps<typeof CurrentOrderItem.propTypes>) { // items, index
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
            <View style={styles.bottomParent}>
                <View style={styles.statusParent}>
                    {/* <OrderAcceptedIcon width={24} height={24} /> */}
                    <MenuIcon Icon={OrderAcceptedIcon} iconDimension={22} backgroundColor="rgba(255,255,255, 0.5)" />
                    {/*// @ts-ignore */}
                    <ThreeDotsIcon width={21} height={21} />
                    {/* <PreparingOrderIcon width={24} height={24} /> */}
                    <MenuIcon Icon={PreparingOrderIcon} iconDimension={28} backgroundColor="#ffff" />
                    {/*// @ts-ignore */}
                    <ThreeDotsIcon width={21} height={21} />
                    {/* <OutForDeliveryIcon width={24} height={24} /> */}
                    <MenuIcon Icon={OutForDeliveryIcon} iconDimension={22} backgroundColor="rgba(250,250,250, 0.5)" />
                    {/*// @ts-ignore */}
                    <ThreeDotsIcon width={21} height={21} />
                    {/* <DeliveredIcon width={24} height={24} /> */}
                    <MenuIcon Icon={DeliveredIcon} iconDimension={22} backgroundColor="rgba(250,250,250, 0.5)" />
                </View>
                <Text style={styles.statusText}>
                    Preparing Your Order
                </Text>
            </View>
        </View>
    )
}

CurrentOrderItem.propTypes = {

}

const styles = StyleSheet.create({
    ordersParent: {
        // height: 200,
        width: "100%",
        backgroundColor: "white",
        overflow: "hidden",
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "#14B61B",
        shadowColor: "#3D3D3D",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.14,
        shadowRadius: 5,
        elevation: 4,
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
    },
    orderDetailsParent: {
        height: "auto",
        width: "100%",
        // backgroundColor: "red",
        paddingHorizontal: 12,
        flexDirection: "column",
        paddingVertical: 8,
    },
    orderDetailsTitleText: {
        fontFamily: "fontRegular",
        fontSize: 13.5,
        color: "#989898",
        marginTop: 4,
    },
    orderDetailsContentText: {
        fontFamily: "fontSemiBold",
        fontSize: 13.5,
        marginBottom: 4,
    },
    bottomParent: {
        backgroundColor: "#14B61B",
        flexDirection: "column",
        borderBottomLeftRadius: 4,
        borderBottomRightRadius: 4,
        alignItems: "center",
        paddingHorizontal: 12,
        paddingTop: 25,
    },
    statusParent: {
        width: "100%",
        // backgroundColor: "red",
        flexDirection: "row",
        justifyContent: "space-evenly",
        paddingBottom: 14,
        alignItems: "center",
    },
    statusText: {
        fontFamily: "fontSemiBold",
        fontSize: 17,
        color: "#ffff",
        // marginTop: 8,
        paddingBottom: 13,
    },
});
