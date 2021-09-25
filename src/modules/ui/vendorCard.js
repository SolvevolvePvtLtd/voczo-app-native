import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { SvgXml } from "react-native-svg";
import StarIcon from "../../../assets/icons/star.svg";

export default class VendorCard extends React.Component {
  render = () => (
    <TouchableOpacity
      style={styles.vendorCard}
      onPress={this.props.onClick}
      //   onPress={() => Alert.alert("Vendor Fragment")}
    >
      <Image style={styles.vendorImage} source={this.props.vendorImage} />
      <View style={styles.vendorDetails}>
        <View style={styles.contentView}>
          <Text style={styles.vendorName}>{this.props.vendorName}</Text>
          <Text style={styles.vendorCuisine}>{this.props.vendorCuisine}</Text>
        </View>
        <View style={styles.vendorRatingView}>
          {/* <Image style={styles.ratingimage} source={this.props.ratingimage} /> */}
          <StarIcon style={styles.ratingimage} width={14} height={14} />
          <Text style={styles.ratingText}>{this.props.ratingText}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

//14B61B

const styles = StyleSheet.create({
  vendorCard: {
    width: 360,
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 5,
  },
  vendorImage: {
    height: 108,
    width: "100%",
    backgroundColor: "yellow",
  },
  contentView: {
    width: "auto",
    // backgroundColor: "green",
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
    // backgroundColor: "pink",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  vendorCuisine: {
    color: "#fff",
    alignSelf: "flex-start",
    paddingLeft: 14,
    paddingBottom: 14,
    fontFamily: "fontSemiBold",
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
  ratingimage: {
    alignSelf: "center",
    marginLeft: 2,
    // backgroundColor: "yellow",
  },
  ratingText: {
    alignSelf: "center",
    fontFamily: "fontSemiBold",
    fontSize: 14,
    // marginRight: 1,
    color: "#14B61B",
  },
});
