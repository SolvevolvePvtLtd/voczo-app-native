import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
} from "react-native";
import PropTypes, { InferProps } from "prop-types";
import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";

export default function NavBar(params: InferProps<typeof NavBar.propTypes>) {
    return (
        <View>
            <View style={styles.topContainer}>
                <TouchableOpacity onPress={() => params.navigation?.goBack()}>
                    {/*// @ts-ignore */}
                    <BackNavigationIcon width={24} height={24} />
                </TouchableOpacity >
                <Text style={styles.title} numberOfLines={1}>
                    {params.title}
                </Text>
            </View>
            <View style={styles.dividerLine}></View>
        </View>
    )
};

NavBar.propTypes = {
    title: PropTypes.string,
    navigation: PropTypes.any
};

const styles = StyleSheet.create({
    topContainer: {
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        // backgroundColor: "green",
        paddingStart: 20,
        paddingEnd: 20,
    },
    title: {
        color: "#3D3D3D",
        alignSelf: "center",
        fontFamily: "fontSemiBold",
        fontSize: 22,
        marginLeft: 15,
    },
    dividerLine: {
        height: 1.5,
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
    },
});