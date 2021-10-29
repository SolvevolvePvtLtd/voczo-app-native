import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    SafeAreaView,
    ScrollView,
} from "react-native";
import React from "react";

import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import { useState } from "react";
import { TextInput } from "react-native-gesture-handler";
import StarRating from "../../components/common/star-rating";
import SmilyRating from "../../components/common/smily-rating";


export default function RatingScreen({ navigation }) {

    const [overAllRating, setOverAllRating] = useState(0);

    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : null}
        >
            <SafeAreaView style={styles.container}>
                <ScrollView style={{ flex: 1, marginBottom: 90 }}>
                    <View style={styles.topContainer}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <BackNavigationIcon width={24} height={24} />
                        </TouchableOpacity>
                        <Text style={styles.RateOrderTitle} numberOfLines={1}>
                            Rate Order
                        </Text>
                    </View>
                    <View style={styles.dividerLine}></View>
                    <View style={styles.ratingParent}>
                        <View style={styles.ratingParentView}>
                            <SmilyRating
                                title={"How was the experience?"}
                                subtitle={"Please rate your overall experience with the restaurant"}
                                setRating={setOverAllRating} />
                        </View>
                        <View style={styles.broadDividerLine}></View>
                        {/* <InteractiveRating title={"How was the delivery?"} subtitle={"Please rate the delivery experience"} />
                        <View style={styles.dividerLine}></View> */}
                        <View style={{
                            opacity: overAllRating > 0 ? 1 : 0.3,
                        }}>
                            <View style={styles.ratingParentView} >
                                <StarRating title="How was the food quality?" iconDimension={16} />
                                <View style={{ ...styles.dividerLine, marginTop: 27, }}></View>
                                <StarRating title="How was the food quantity?" iconDimension={16} />
                                <View style={{ ...styles.dividerLine, marginTop: 27, }}></View>
                                <StarRating title="How was the delivery?" iconDimension={16} />
                                <View style={{ ...styles.dividerLine, marginTop: 27, }}></View>

                                <View style={styles.commentsParent}>
                                    <TextInput
                                        style={{
                                            fontFamily: "fontRegular",
                                            fontSize: 16,
                                            // marginTop: 30,
                                        }}
                                        placeholder="Additional Comments (optional)"
                                        returnKeyType="done"
                                        multiline={true}
                                        numberOfLines={4}
                                        maxLength={160}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
                <View style={styles.CloseSaveParent}>
                    <TouchableOpacity style={styles.SaveView}>
                        <Text style={{ ...styles.CloseSaveTextStyle, color: "white" }}>
                            Submit Feedback
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView >
    );
}

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "white",
        // justifyContent: "center",
        alignContent: "center",
    },
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight,
        flexDirection: "column",

    },
    topContainer: {
        // width: "100%",
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 5,
        // backgroundColor: "green",
        paddingStart: 20,
        paddingEnd: 20,
    },
    RateOrderTitle: {
        color: "#000",
        // alignSelf: "flex-start",
        fontFamily: "fontBold",
        fontSize: 22,
        marginLeft: 15,
        alignSelf: "center",
    },
    CloseSaveParent: {
        marginVertical: 20,
        marginHorizontal: 20,
        flexDirection: "row",
        borderRadius: 12,
        overflow: "hidden",
        justifyContent: "space-between",
        position: "absolute",
        bottom: 0,
    },
    SaveView: {
        // height: "100%",
        width: "100%",
        backgroundColor: "#14B61B",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 15,
    },
    CloseSaveTextStyle: {
        fontFamily: "fontSemiBold",
        fontSize: 20,
    },
    dividerLine: {
        height: 1.5,
        // width: "100%",
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
        marginEnd: 20,

    },
    ratingParent: {
        // backgroundColor: "yellow",
        flexDirection: "column",
        justifyContent: "center",
        // paddingHorizontal: 20,
        // alignItems: "flex-start",
    },
    subtitleText: {
        color: "#3D3D3D",
        fontFamily: "fontBold",
        fontSize: 20,
        // marginLeft: 15,
        alignSelf: "flex-start",
        marginBottom: 10,
    },

    ratingParentView: {
        flexDirection: "column",
        // marginTop: 20,
        // marginBottom: 20,
        // backgroundColor: "red",
        paddingHorizontal: 20,


    },
    commentsParent: {
        // backgroundColor: "pink",
        borderBottomColor: '#3D3D3D',
        // borderOpacity: 0.07,
        borderBottomWidth: 0.5,
        width: "98%",
        marginBottom: 10,
        // marginEnd: 20,
        alignSelf: "flex-start"

    },
    CloseSaveTextStyle: {
        fontFamily: "fontSemiBold",
        fontSize: 20,
    },
    CloseSaveParent: {
        marginVertical: 20,
        marginHorizontal: 20,
        flexDirection: "row",
        borderRadius: 12,
        overflow: "hidden",
        justifyContent: "space-between",
        position: "absolute",
        bottom: 0,
    },
    SaveView: {
        // height: "100%",
        width: "100%",
        backgroundColor: "#14B61B",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 15,
    },
    CloseSaveTextStyle: {
        fontFamily: "fontSemiBold",
        fontSize: 20,
    },
    broadDividerLine: {
        height: 6,
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
        // marginEnd: 20,
    },

});
