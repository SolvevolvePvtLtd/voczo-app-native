import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
  ImageSourcePropType
} from "react-native";
import Animated from "react-native-reanimated";
import PropTypes, { InferProps } from "prop-types";
import StarIcon from "../../../assets/icons/star.svg";



export default function VendorCard(props: InferProps<typeof VendorCard.propTypes>) {

  const scaleInAnimated = new Animated.Value(0);
  const scaleOutAnimated = new Animated.Value(0);

  return (
    <View
      style={styles.vendorCard}
    //   onPress={() => Alert.alert("Vendor Fragment")}
    >
      <TouchableOpacity
        activeOpacity={1}
        style={{ width: "100%" }}
        onPress={props.onClick}
      >
        <View style={styles.vendorContainer}>
          <Image style={styles.vendorImage} source={props.vendorImage as ImageSourcePropType} />
          <View style={styles.vendorDetails}>
            <View style={styles.contentView}>
              <Text style={styles.vendorName}>{props.vendorName}</Text>
              <Text style={styles.vendorCuisine}>
                {props.vendorCuisine}
              </Text>
            </View>
            <View style={styles.vendorRatingView}>
              {/*// @ts-ignore */}
              <StarIcon style={styles.ratingImage} width={14} height={14} />
              <Text style={styles.ratingText}>{props.ratingText}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

VendorCard.propTypes = {
  vendorName: PropTypes.string.isRequired,
  vendorImage: PropTypes.any.isRequired,
  vendorCuisine: PropTypes.string,
  ratingText: PropTypes.string,
  onClick: PropTypes.func.isRequired,

  // vendorCuisine: {
  //   type: PropTypes.string,
  // },
  // onClick: {
  //   type: PropTypes.func.isRequired,
  //   default: () => { },
  // },
  // ratingText: {
  //   type: PropTypes.string,
  // },
};
VendorCard.defaultProps = {
  vendorCuisine: "",
  ratingText: "",
  onClick: () => { },
};

const styles = StyleSheet.create({
  vendorCard: {
    backgroundColor: "white",
    borderRadius: 14,
    marginHorizontal: 10,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    shadowColor: "#3D3D3D",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.14,
    shadowRadius: 5,
    elevation: 4,
  },

  vendorContainer: {
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    flexDirection: "column",
  },

  vendorImage: {
    height: 148,
    width: "100%",
    backgroundColor: "yellow",
  },
  contentView: {
    width: "auto",
    alignSelf: "flex-start",
    paddingRight: 14,
  },
  vendorName: {
    color: "#3D3D3D",
    alignSelf: "flex-start",
    paddingLeft: 14,
    paddingTop: 12,
    paddingBottom: 6,
    fontFamily: "fontSemiBold",
    fontSize: 22,
  },
  vendorDetails: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  vendorCuisine: {
    alignSelf: "flex-start",
    paddingLeft: 14,
    paddingBottom: 14,
    fontFamily: "fontRegular",
    fontSize: 16,
    color: "#989898",
  },
  vendorRatingView: {
    width: "auto",
    height: 21,
    backgroundColor: "rgba(20,182,27,0.1)",
    marginTop: 14,
    marginLeft: 14,
    justifyContent: "center",
    borderRadius: 6,
    flexDirection: "row-reverse",
    paddingRight: 6,
    paddingLeft: 5,
    borderWidth: 1.2,
    borderColor: "#14B61B",
  },
  ratingImage: {
    alignSelf: "center",
    marginLeft: 2,
  },
  ratingText: {
    alignSelf: "center",
    fontFamily: "fontSemiBold",
    fontSize: 14,
    // marginRight: 1,
    color: "#14B61B",
  },
});
