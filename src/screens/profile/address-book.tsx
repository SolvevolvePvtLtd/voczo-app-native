import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';

import BackNavigationIcon from '../../../assets/icons/back-navigation-icon.svg';
import AddIconColored from '../../../assets/icons/plus-colored.svg';
import NavBar from '../../components/common/navbar';
import ExistingAddressWithMenu from '../../components/others/existing-address-with-menu';

export default function AddressBook({ navigation }: any) {
  return (
    <KeyboardAvoidingView
      style={styles.parent}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        {/* <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <BackNavigationIcon width={24} height={24} />
          </TouchableOpacity>
          <Text style={styles.MyAddress} numberOfLines={1}>
            My Addresses
          </Text>
        </View> */}
        <NavBar navigation={navigation} title="My Addresses" />
        <View style={styles.dividerLine}></View>
        <TouchableOpacity
          style={styles.addNewAddressContainer}
          onPress={() => {
            navigation.navigate({ name: 'ADD_ADDRESS' });
          }}
        >
          <AddIconColored width={17} height={17} />
          <Text style={styles.addNewAddressText} numberOfLines={1}>
            Add Address
          </Text>
        </TouchableOpacity>
        <View style={styles.dividerLine}></View>
        <View style={styles.contentContainer}>
          <ExistingAddressWithMenu />
          <View style={styles.dividerLine}></View>
          <ExistingAddressWithMenu />
          <View style={styles.dividerLine}></View>
          <ExistingAddressWithMenu />
          <View style={styles.dividerLine}></View>
          <ExistingAddressWithMenu />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'column',
    // backgroundColor: "#03B660",
    paddingStart: 20,
    paddingEnd: 20,
  },
  topContainer: {
    // width: "100%",
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    // backgroundColor: "green",
    paddingStart: 20,
    paddingEnd: 20,
  },
  MyAddress: {
    color: '#000',
    // alignSelf: "flex-start",
    fontFamily: 'fontBold',
    fontSize: 22,
    marginLeft: 15,
    alignSelf: 'center',
  },
  addNewAddressContainer: {
    // width: "100%",
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    // backgroundColor: "green",
    paddingStart: 20,
    paddingEnd: 20,
  },
  addNewAddressText: {
    color: '#000',
    alignSelf: 'center',
    fontFamily: 'fontSemiBold',
    fontSize: 18,
    paddingLeft: 8,
    letterSpacing: 0.5,
  },
  dividerLine: {
    height: 1.5,
    // width: "100%",
    backgroundColor: '#3D3D3D',
    opacity: 0.07,
  },
});
