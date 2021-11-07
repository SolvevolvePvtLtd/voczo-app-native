import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
    KeyboardAvoidingView,
    StatusBar,
    ScrollView,
    FlatList
} from "react-native";
import React, { useState } from "react";
import DropDownPicker from 'react-native-dropdown-picker';

import TextField from "../../components/common/text-field";
import BackNavigationIcon from "../../../assets/icons/BackNavigationIcon.svg";
import CLoseIcon from "../../../assets/icons/CloseIcon.svg";

export default function ReferAShop({ navigation }: any) {
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 50 : 0
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState([
        { label: 'Andhra Pradesh', value: 'Andhra Pradesh' },
        { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh' },
        { label: 'Assam', value: 'Assam' },
        { label: 'Bihar', value: 'Bihar' },
        { label: 'Chhattisgarh', value: 'Chhattisgarh' },
        { label: 'Goa', value: 'Goa' },
        { label: 'Gujarat', value: 'Gujarat' },
        { label: 'Haryana', value: 'Haryana' },
        { label: 'Himachal Pradesh', value: 'Himachal Pradesh' },
        { label: 'Jharkhand', value: 'Jharkhand' },
        { label: 'Karnataka', value: 'Karnataka' },
        { label: 'Kerala', value: 'Kerala' },
        { label: 'Madhya Pradesh', value: 'Madhya Pradesh' },
        { label: 'Maharashtra', value: 'Maharashtra' },
        { label: 'Manipur', value: 'Manipur' },
        { label: 'Meghalaya', value: 'Meghalaya' },
        { label: 'Mizoram', value: 'Mizoram' },
        { label: 'Nagaland', value: 'Nagaland' },
        { label: 'Odisha', value: 'Odisha' },
        { label: 'Punjab', value: 'Punjab' },
        { label: 'Rajasthan', value: 'Rajasthan' },
        { label: 'Sikkim', value: 'Sikkim' },
        { label: 'Tamil Nadu', value: 'Tamil Nadu' },
        { label: 'Telangana', value: 'Telangana' },
        { label: 'Tripura', value: 'Tripura' },
        { label: 'Uttar Pradesh', value: 'Uttar Pradesh' },
        { label: 'Uttarakhand', value: 'Uttarakhand' },
        { label: 'West Bengal', value: 'West Bengal' }
    ]);
    return (
        <KeyboardAvoidingView
            style={styles.parent}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={keyboardVerticalOffset}>
            <View style={styles.container}>
                <View style={styles.topContainer}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        {/*// @ts-ignore */}
                        <BackNavigationIcon width={24} height={24} />
                    </TouchableOpacity>
                    <Text style={styles.EditProfileTitle} numberOfLines={1}>
                        Refer Shop
                    </Text>
                </View>
                <View style={styles.dividerLine}></View>
                <View style={{ flex: 1, paddingBottom: 90, paddingTop: 8 }}>
                    <ScrollView style={{ flex: 1 }} >
                        <TextField title="Shop Name" placeholder="Shop Name *" />
                        <TextField title="Shop Speciality" placeholder="What drives you there? *" />
                        <TextField title="Shop Contact Number" placeholder="Shop's Contact Number" keyboardType="numeric" />
                        <TextField title="Shop Address" placeholder="Shop's Whereabout *" />
                        <TextField title="Pin Code" placeholder="Pin Code" keyboardType="numeric" />

                        <View style={{
                            paddingVertical: 10,
                            paddingHorizontal: 20,
                        }}>
                            <Text style={styles.DropDownTitleText}>Select State</Text>
                            <DropDownPicker
                                listMode="MODAL"
                                open={open}
                                value={value}
                                items={items}
                                setOpen={setOpen}
                                setValue={setValue}
                                setItems={setItems}
                                loading={loading}
                                modalTitle="Select State"
                                CloseIconComponent={({ style }) => {
                                    {/*// @ts-ignore */ }
                                    return <CLoseIcon style={style} />
                                }}
                                placeholder="Select State *"
                                style={{
                                    alignItems: "center",
                                    height: 48,
                                    borderRadius: 10,
                                    borderWidth: 1.5,
                                    borderColor: "#ddd",
                                }}
                                placeholderStyle={{
                                    fontSize: 14,
                                    color: "#aaa",
                                }}
                                closeIconStyle={{
                                    width: 25,
                                    height: 25
                                }}
                                listParentContainerStyle={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    backgroundColor: "white",
                                }}
                                modalProps={{
                                    animationType: "slide",
                                    presentationStyle: "pageSheet",
                                    hardwareAccelerated: true,
                                }}
                                modalTitleStyle={{
                                    fontWeight: "bold"
                                }}
                            />
                        </View>
                    </ScrollView>
                </View>
                <View style={styles.SaveContainer}>
                    <TouchableOpacity style={styles.SaveView}>
                        <Text style={{ ...styles.CloseSaveTextStyle, color: "white" }}>
                            Save
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView >
    );
}

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    container: {
        flex: 1,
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
    EditProfileTitle: {
        color: "#000",
        // alignSelf: "flex-start",
        fontFamily: "fontBold",
        fontSize: 22,
        marginLeft: 15,
        alignSelf: "center",
    },
    SaveContainer: {
        width: "100%",
        backgroundColor: "white",
        position: "absolute",
        bottom: 0,
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    SaveView: {
        backgroundColor: "#14B61B",
        borderRadius: 12,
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
        // marginBottom: 5,
    },
    DropDownTitleText: {
        color: "#3b3b3b",
        fontFamily: "fontSemiBold",
        fontSize: 20,
        marginBottom: 5,
    },
});
