import React, { useState } from "react";
import {
    StyleSheet,
    Dimensions
} from "react-native";
import Carousel, { Pagination } from 'react-native-snap-carousel';
import CurrentOrderItem from "./current-order-item";

export default function CurrentOrder() {

    const [activeIndex, setActiveIndex] = useState(0);

    const carouselItems = [
        {
            title: "Item 1",
            text: "Text 1",
        },
        {
            title: "Item 2",
            text: "Text 2",
        }
    ];

    // constructor(props) {
    //     super(props);
    //     this.state = {
    //         activeIndex: 0,
    //         carouselItems: [
    //             {
    //                 title: "Item 1",
    //                 text: "Text 1",
    //             },
    //             {
    //                 title: "Item 2",
    //                 text: "Text 2",
    //             }
    //         ]
    //     }
    // }


    return (
        <>
            <Carousel
                layout={"default"}
                data={carouselItems}
                sliderWidth={Dimensions.get('window').width}
                itemWidth={Dimensions.get('window').width - 20}
                renderItem={val => <CurrentOrderItem {...val} />}
                onSnapToItem={index => setActiveIndex(index)}
            />

            <Pagination
                dotsLength={carouselItems.length}
                activeDotIndex={activeIndex}
                // containerStyle={{ height: 50 }}
                containerStyle={{ marginTop: 25, paddingVertical: 0 }}
                // containerStyle={{paddingVertical: 0}}
                dotStyle={{
                    width: 8,
                    height: 8,
                    borderRadius: 5,
                    marginHorizontal: 0,
                    backgroundColor: '#14B61B'
                }}
                inactiveDotStyle={{
                    // Define styles for inactive dots here
                }}
                inactiveDotOpacity={0.4}
                inactiveDotScale={0.6}
            />

        </>
    );
}

const styles = StyleSheet.create({
    ordersParent: {
        // height: 200,
        width: "100%",
        backgroundColor: "white",
        overflow: "hidden",
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "#3D3D3D",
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
        // marginTop: 8,
    },
    orderDetailsContentText: {
        fontFamily: "fontSemiBold",
        fontSize: 13.5,
        marginBottom: 4,
    },
    bottomParent: {
        width: "100%",
        backgroundColor: "#3D3D3D",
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
        paddingBottom: 12,
    },
    statusText: {
        fontFamily: "fontSemiBold",
        fontSize: 17,
        color: "#FFD600",
        // marginTop: 8,
        paddingBottom: 13,
    },
});
