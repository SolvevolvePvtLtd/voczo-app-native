import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    SafeAreaView,
} from "react-native";
import React from "react";

import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import RatingComponent from "../../components/main/rating-component";
import StarDefaultIcon from "../../../assets/icons/starDefault.svg";
import { useState } from "react";
import { TextInput } from "react-native-gesture-handler";


export default function RatingScreen({ navigation }) {

    const ratingCount = 5;
    const [rating, setRating] = useState(0);

    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : null}
            enabled>
            <SafeAreaView style={styles.container}>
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
                    <Text style={styles.subtitleText} numberOfLines={1}>
                        Food Quality
                    </Text>
                    <View style={styles.ratingParentView}>
                        {
                            Array.from(Array(ratingCount).keys()).map((_, index) => {
                                return (
                                    <RatingComponent
                                        key={index} Icon={StarDefaultIcon}
                                        iconDimension={18}
                                        isTouchable={true}
                                        fontSize={20}
                                        gap={6}
                                        index={index}
                                        setRating={setRating} />
                                )
                            })
                        }
                    </View>
                    <View style={styles.commentsParent}>
                        <TextInput
                            style={{
                                fontFamily: "fontRegular",
                                fontSize: 16,
                            }}
                            placeholder="Additional Comments (optional)"
                            returnKeyType="done"
                            multiline={true}
                            numberOfLines={4}
                            maxLength={160}
                        />
                    </View>
                    <View style={styles.dividerLine}></View>
                </View>
                <View style={styles.ratingParent}>
                    <Text style={styles.subtitleText} numberOfLines={1}>
                        Delivery Experience
                    </Text>
                    <View style={styles.ratingParentView}>
                        {
                            Array.from(Array(ratingCount).keys()).map((_, index) => {
                                return (
                                    <RatingComponent
                                        key={index} Icon={StarDefaultIcon}
                                        iconDimension={18}
                                        isTouchable={true}
                                        fontSize={20}
                                        gap={6}
                                        index={index}
                                        setRating={setRating} />
                                )
                            })
                        }
                    </View>
                    <View style={styles.commentsParent}>
                        <TextInput
                            style={{
                                fontFamily: "fontRegular",
                                fontSize: 16,
                            }}
                            placeholder="Additional Comments (optional)"
                            returnKeyType="done"
                            multiline={true}
                            numberOfLines={4}
                            maxLength={160}
                        />
                    </View>
                    <View style={styles.dividerLine}></View>
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "#ffffff",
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
        marginBottom: 15,
    },
    ratingParent: {
        // backgroundColor: "yellow",
        flexDirection: "column",
        justifyContent: "center",
        paddingHorizontal: 20,
        alignItems: "flex-start",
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
        flexDirection: "row",
        // marginTop: 20,
        // marginBottom: 10

    },
    commentsParent: {
        // backgroundColor: "red",
        borderBottomColor: '#000000',
        borderBottomWidth: 0.5,
        width: "100%",
        marginBottom: 10,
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
});
