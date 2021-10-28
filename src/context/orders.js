import React from "react";
import { createContext, useContext } from "react"

export const OrderContext = React.createContext({
    ratingSheetVisible: false,
    ratingOrderId: "000",
    showRatingSheet: (ratingSheetVisible) => { },
    setRatingOrderId: (ratingOrderId) => { },

});

export function useOrders() {
    return useContext(OrderContext);
}