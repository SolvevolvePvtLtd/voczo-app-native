import React from "react";
import {
    Image,
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
} from "react-native";
import PropTypes, { InferProps } from "prop-types";


export default function OffersCard({ title, logo, details, code }: InferProps<typeof OffersCard.propTypes>) {
    return (
        <View style={styles.container}>
            <View style={styles.CouponLogoContainer}>
                {/* <Image
                    source={require("../../../assets/zomatoLogo.png")}
                    style={styles.Couponlogo}
                ></Image> */}
            </View>
            <Text
                style={styles.CouponTitle}
                numberOfLines={1}>Get 30% OFF up to ₹80</Text>
            <Text
                style={styles.CouponDetails}
                numberOfLines={1}>Valid on orders with items worth ₹149 or more.</Text>
            <View style={styles.dividerLine}></View>
            <View style={styles.couponParent}>
                <View style={styles.couponCodeContainer}>
                    <Text style={styles.CouponCodeText}
                        numberOfLines={1}
                    >VOCZONOW</Text>
                </View>
                <TouchableOpacity style={styles.ApplyButton}>
                    <Text style={styles.ApplyButtonText}>APPLY</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.dividerLine}></View>
        </View >
    )
};



OffersCard.propTypes = {
    title: PropTypes.string,
    logo: PropTypes.object,
    details: PropTypes.string,
    code: PropTypes.string,
};


const styles = StyleSheet.create({
    container: {
        // backgroundColor: "green",
        paddingHorizontal: 20,
        marginVertical: 20,
        // marginBottom: -85,
    },
    CouponLogoContainer: {
        aspectRatio: 4.5,
        height: 21,
        backgroundColor: "white",
        overflow: "hidden",
    },
    Couponlogo: {
        flex: 1,
        width: undefined,
        height: undefined,
        resizeMode: 'contain'
    },
    CouponTitle: {
        fontFamily: "fontSemiBold",
        fontSize: 17,
        marginTop: 10,
        opacity: 0.8,
    },
    CouponDetails: {
        fontFamily: "fontRegular",
        fontSize: 13,
        marginTop: 4,
        color: "#8E8E8E",
        opacity: 0.8,
        marginBottom: 10,
    },
    dividerLine: {
        height: 1.5,
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
    },
    broadDividerLine: {
        height: 6,
        backgroundColor: "#f3f3f3",
    },
    couponParent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 14,
        // backgroundColor: "red"
    },
    couponCodeContainer: {
        backgroundColor: "rgba(20,182,27,0.1)",
        // marginTop: 14,
        justifyContent: "center",
        borderRadius: 6,
        padding: 5,
        borderWidth: 1.2,
        borderColor: "#14B61B",
        borderStyle: 'dashed',
        // width: "60%",
        maxWidth: "60%",

    },
    CouponCodeText: {
        // alignSelf: "center",
        fontFamily: "fontSemiBold",
        fontSize: 17,
        color: "#14B61B",
        letterSpacing: 2,
    },
    ApplyButton: {
        paddingLeft: 10,
    },
    ApplyButtonText: {
        fontFamily: "fontSemiBold",
        fontSize: 14,
        color: "#3D3D3D",
        opacity: 0.5,
    },
});