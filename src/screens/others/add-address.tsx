import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    TextInput,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import React, { useState, useEffect } from 'react';
import * as Location from 'expo-location';

import BackNavigationIcon from "../../../assets/icons/back-navigation-icon.svg";
import AddIconColored from "../../../assets/icons/plus-colored.svg";
import LocationIcon from "../../../assets/icons/location.svg";
import MenuIcon from "../../components/common/menu-icon"
import MenuVertical from "../../../assets/icons/menu-vertical.svg"

export default function AddAddress({ navigation }: any) {

    const [location, setLocation] = useState({
        latitude: 31.2548,
        longitude: 75.7002,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });
    const [errorMsg, setErrorMsg] = useState();

    // useEffect(() => {
    //     (async () => {
    //         let { status } = await Location.requestForegroundPermissionsAsync();
    //         if (status !== 'granted') {
    //             setErrorMsg('Permission to access location was denied');
    //             return;
    //         }

    //         let location = await Location.getCurrentPositionAsync({});

    //         console.log("Location", location);

    //         setLocation(location);
    //     })();
    // }, []);

    //TODO: Height of mapview
    return (

        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.mapContainer}>
                <MapView
                    showsUserLocation={true}
                    showsMyLocationButton={true}
                    style={{ alignSelf: "stretch", height: "77.5%" }}
                    region={location}
                    provider={PROVIDER_GOOGLE}
                    loadingEnabled={true}
                >
                    <Marker coordinate={location} title='Marker'
                    />

                </MapView>


            </View>
            <View style={styles.topContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    {/*// @ts-ignore */}
                    <BackNavigationIcon width={24} height={24} />
                </TouchableOpacity>
            </View>

            <View style={{ ...styles.bottomContainer, marginTop: 20 }}>
                <Text style={styles.AddressDetailsText} numberOfLines={1}>
                    Enter Address Details
                </Text>

                <View style={{ ...styles.addressComponentsParent, paddingVertical: 6 }}>
                    <Text style={{ fontFamily: "fontRegular", fontSize: 18, color: "#bdbdbd", paddingBottom: 6 }}>
                        Your Location
                    </Text>
                    <Text style={{ fontFamily: "fontBold", fontSize: 20, color: "#000" }}>
                        Punjab, India
                    </Text>
                </View>

                <View style={styles.addressComponentsParent}>
                    <TextInput
                        style={{
                            fontFamily: "fontRegular",
                            fontSize: 18,
                            // marginTop: 15,
                        }}
                        placeholder="Complete Address *"
                        returnKeyType="done"
                        numberOfLines={3}
                        multiline={true}
                        maxLength={150}
                        placeholderTextColor="#bdbdbd"
                    />
                </View>
                <View style={styles.addressComponentsParent}>
                    <TextInput
                        style={{
                            fontFamily: "fontRegular",
                            fontSize: 18,
                            marginTop: 20,

                        }}
                        placeholder="Landmark (Optional)"
                        returnKeyType="done"
                        numberOfLines={1}
                        maxLength={50}
                        placeholderTextColor="#bdbdbd"
                    />
                </View>
                <View style={styles.CloseSaveParent}>
                    <TouchableOpacity style={styles.SaveView}>
                        <Text style={{ ...styles.CloseSaveTextStyle, color: "white" }}>
                            Save
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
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
        alignItems: "flex-start",
        paddingTop: 10,
        // marginBottom: 5,
        backgroundColor: "transparent",
        paddingStart: 20,
        // opacity: 0.7
        position: "absolute",

    },
    AddAddressText: {
        color: "#000",
        // alignSelf: "flex-start",
        fontFamily: "fontBold",
        fontSize: 22,
        marginLeft: 15,
        alignSelf: "center",
    },
    dividerLine: {
        height: 1.5,
        backgroundColor: "#3D3D3D",
        opacity: 0.07,
    },
    mapContainer: {
        // flex: 1,
        // heigh
        // backgroundColor: "red"
    },

    bottomContainer: {
        width: "100%",
        bottom: 0,
        position: "absolute",
        backgroundColor: "white",
        paddingHorizontal: 20,
        borderWidth: 1,

        paddingVertical: 10,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderColor: "#bdbdbd",
    },
    AddressDetailsText: {
        color: "#000",
        fontFamily: "fontBold",
        fontSize: 22,
        alignSelf: "flex-start",
        marginBottom: 10,
    },
    addressComponentsParent: {
        // backgroundColor: "pink",
        borderBottomColor: '#3D3D3D',
        // borderOpacity: 0.07,
        borderBottomWidth: 0.5,
        width: "98%",
        marginBottom: 10,
        // marginEnd: 20,
        alignSelf: "flex-start"
    },
    CloseSaveParent: {
        marginVertical: 20,
        marginHorizontal: 20,
        flexDirection: "row",
        borderRadius: 12,
        overflow: "hidden",
        justifyContent: "space-between",
        // position: "absolute",
        // bottom: 0,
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


