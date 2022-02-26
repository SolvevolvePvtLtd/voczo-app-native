import React, { useMemo } from "react";
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
} from "react-native-reanimated";
import PropTypes, { InferProps } from "prop-types";
import { ViewPropTypes } from "react-native";

export default function CustomBackdrop({
    animatedIndex, style
}: InferProps<typeof CustomBackdrop.propTypes>) {

    // animated variables
    const containerAnimatedStyle = useAnimatedStyle(() => ({
        opacity: interpolate(
            animatedIndex.value,
            [0, 1],
            [0, 1],
            Extrapolate.CLAMP
        ),
    }));

    // styles
    const containerStyle = useMemo(
        () => [
            style,
            {
                backgroundColor: "#a8b5eb",
            },
            containerAnimatedStyle,
        ],
        [style, containerAnimatedStyle]
    );

    return <Animated.View style={containerStyle} />;
};

CustomBackdrop.propTypes = {
    animatedIndex: {
        type: PropTypes.number,
    },
    style: {
        type: ViewPropTypes.style,
        default: {},
    },

};
