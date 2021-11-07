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
    Icon: {
        type: PropTypes.elementType,
    },
    iconDimension: {
        type: PropTypes.number,
        default: 22,
    },
    backgroundColor: {
        type: PropTypes.string,
        default: "#f2f2f2",
    },
    opacity: {
        type: PropTypes.number,
        default: 1,
    },
    padding: {
        type: PropTypes.number,
        default: 8,
    },
};


const styles = StyleSheet.create({
    profileContentContainer: {
        borderRadius: 100,
        alignItems: "center",
    },
});