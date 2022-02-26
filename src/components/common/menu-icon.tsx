import React from "react";
import {
    StyleSheet,
    View,
} from "react-native";
import PropTypes, { InferProps } from "prop-types";


export default function MenuIcon({
    Icon, iconDimension, backgroundColor, opacity, padding }
    : InferProps<typeof MenuIcon.propTypes>) {
    return (
        <View style={{
            ...styles.profileContentContainer,
            backgroundColor: backgroundColor,
            opacity: opacity,
            padding: padding,

        }}>
            <Icon width={iconDimension} height={iconDimension} />
        </View>
    )
};



MenuIcon.propTypes = {
    Icon: PropTypes.elementType,
    iconDimension: PropTypes.number,
    backgroundColor: PropTypes.string,
    opacity: PropTypes.number,
    padding: PropTypes.number,
    // Icon: {
    //     type: PropTypes.elementType,
    // },
    // iconDimension: {
    //     type: PropTypes.number,
    // },
    // backgroundColor: {
    //     type: PropTypes.string,
    // },
    // opacity: {
    //     type: PropTypes.number,
    // },
    // padding: {
    //     type: PropTypes.number,
    // },
};
MenuIcon.defaultProps = {
    iconDimension: 22,
    backgroundColor: "#f2f2f2",
    opacity: 1,
    padding: 8,
};

const styles = StyleSheet.create({
    profileContentContainer: {
        borderRadius: 100,
        alignItems: "center",
    },
});