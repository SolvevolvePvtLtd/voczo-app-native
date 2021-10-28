import React from 'react';
import { OrderContext } from './orders';
export default class GlobalState extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            newTask: ''
        }
    }

    state = {
        ratingSheetVisible: false,
        ratingOrderId: "000",
    }

    showRatingSheet = (ratingSheetVisible) => {
        this.setState({ ratingSheetVisible });
    }

    setRatingOrderId = (ratingOrderId) => {
        this.setState({ ratingOrderId });
    }

    render() {
        return (
            <OrderContext.Provider
                value={{
                    ratingSheetVisible: this.state.ratingSheetVisible,
                    ratingOrderId: this.state.ratingOrderId,
                    showRatingSheet: this.showRatingSheet,
                    setRatingOrderId: this.setRatingOrderId
                }}
            >
                {this.props.children}
            </OrderContext.Provider>
        );
    }
}