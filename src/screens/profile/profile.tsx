import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import * as React from 'react';
import * as SecureStore from 'expo-secure-store';

import BackNavigationIcon from '../../../assets/icons/back-navigation-icon.svg';
import AddressBookIcon from '../../../assets/icons/address-book.svg';
import ReferShopIcon from '../../../assets/icons/refer-shop.svg';
import SupportIcon from '../../../assets/icons/support.svg';
import AboutIcon from '../../../assets/icons/about.svg';
import AngleRight from '../../../assets/icons/angle-right.svg';
import { useAuth } from '../../context/auth-context';

export default function Profile({ navigation }: any) {
  const { setAccessToken, setRefreshToken } = useAuth();

  const logOut = React.useCallback(async () => {
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    setAccessToken('');
    setRefreshToken('');
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.profileParentView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            {/*// @ts-ignore */}
            <BackNavigationIcon width={24} height={24} />
          </TouchableOpacity>
        </View>
        <View style={styles.UserDetailsParent}>
          <View style={styles.UserDetails}>
            <Text style={styles.UserName} numberOfLines={1}>
              Prabin
            </Text>
            <Text style={styles.UserEmail}>Prabindas786@gmail.com</Text>
            <TouchableOpacity
              style={styles.editProfileView}
              onPress={() => {
                navigation.navigate({ name: 'EDIT_PROFILE' });
              }}
            >
              <Text style={styles.editProfiletext}>Edit Profile</Text>
              {/*// @ts-ignore */}
              <AngleRight width={20} height={20} />
            </TouchableOpacity>
          </View>
          <View style={styles.UserProfileImage}>
            <TouchableOpacity
              onPress={() => {
                // navigation.navigate({ name: "PROFILE" });
              }}
            >
              <Image
                style={styles.ProfileImage}
                source={require('../../../assets/photo.jpg')}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.profileOrdersParent}>
          <View style={styles.profileDivider}></View>
          {/* <TouchableOpacity style={styles.profileContentParent}>
            <View style={styles.profileContentContainer}>
              <YourOrdersIcon width={22} height={22} />
            </View>
            <Text style={styles.profileContentText}>My Favourites</Text>
          </TouchableOpacity> */}
          <TouchableOpacity
            style={styles.profileContentParent}
            onPress={() => {
              navigation.navigate({ name: 'ADDRESS_BOOK' });
            }}
          >
            <View style={styles.profileContentContainer}>
              {/*// @ts-ignore */}
              <AddressBookIcon width={22} height={22} />
            </View>
            <Text style={styles.profileContentText}>Address Book</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.profileContentParent}
            onPress={() => {
              navigation.navigate({ name: 'REFER_A_SHOP' });
            }}
          >
            <View style={styles.profileContentContainer}>
              {/*// @ts-ignore */}
              <ReferShopIcon width={22} height={22} />
            </View>
            <Text style={styles.profileContentText}>Refer a Shop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.profileContentParent}>
            <View style={styles.profileContentContainer}>
              {/*// @ts-ignore */}
              <SupportIcon width={22} height={22} />
            </View>
            <Text style={styles.profileContentText}>Support</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.profileContentParent}
            onPress={() => {
              navigation.navigate({ name: 'ABOUT_PAGE' });
            }}
          >
            <View style={styles.profileContentContainer}>
              {/*// @ts-ignore */}
              <AboutIcon width={22} height={22} />
            </View>
            <Text style={styles.profileContentText}>About</Text>
          </TouchableOpacity>
          <View style={styles.profileDividerBottom}></View>
          <TouchableOpacity>
            <Text style={styles.profileContentTextBottom}>Send Feedback</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.profileContentTextBottom}>
              Share Voczo With a Friend
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={logOut}>
            <Text style={styles.profileContentTextBottom}>Log Out</Text>
          </TouchableOpacity>
        </View>
        {/* <BottomSheet
          ref={sheetRef}
          snapPoints={["55%", -1]}
          initialSnap={1}
          borderRadius={10}
          renderContent={renderContent}></BottomSheet> */}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  profileParentView: {
    height: '100%',
    width: '100%',
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    // height: "100%",
    flexDirection: 'column',
    backgroundColor: 'white',
    // alignItems: "center",
  },
  topContainer: {
    width: '100%',
    height: 50,
    paddingStart: 20,
    paddingEnd: 20,
    // backgroundColor: "yellow",
    flexDirection: 'row',
    alignItems: 'center',
  },
  UserDetailsParent: {
    height: 100,
    // width: "100%",
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingStart: 20,
    paddingEnd: 20,
  },
  UserDetails: {
    color: '#3D3D3D',
    // backgroundColor: "green",
    alignSelf: 'center',
  },
  UserName: {
    color: '#3D3D3D',
    alignSelf: 'flex-start',
    fontFamily: 'fontBold',
    fontSize: 30,
    paddingBottom: 4,
  },
  UserEmail: {
    color: '#3D3D3D',
    alignSelf: 'flex-start',
    fontFamily: 'fontRegular',
    fontSize: 18,
    paddingBottom: 6,
  },

  UserProfileImage: {
    aspectRatio: 1,
    width: '25%',
    // backgroundColor: "pink",
    borderRadius: 200,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 5,
    alignSelf: 'center',
  },
  ProfileImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  editProfileView: {
    // backgroundColor: "pink",
    flexDirection: 'row',
  },
  editProfiletext: {
    color: '#14B61B',
    // alignSelf: "flex-start",
    fontFamily: 'fontSemiBold',
    fontSize: 14,
    alignSelf: 'center',
  },
  profileDivider: {
    height: 1.5,
    // width: "100%",
    backgroundColor: '#3D3D3D',
    opacity: 0.07,
    marginBottom: 18,
  },
  profileDividerBottom: {
    height: 1.5,
    // width: "100%",
    backgroundColor: '#3D3D3D',
    opacity: 0.07,
    marginTop: 18,
  },
  profileOrdersParent: {
    height: 100,
    // width: "100%",
    flexDirection: 'column',
    paddingStart: 20,
    paddingEnd: 20,
    paddingTop: 20,
    // backgroundColor: "red",
  },
  profileFoodOrderText: {
    color: '#949494',
    fontFamily: 'fontRegular',
    fontSize: 17,
    marginBottom: 12,
  },
  profileContentText: {
    color: '#3D3D3D',
    fontFamily: 'fontSemiBold',
    fontSize: 19,
    // paddingLeft: 10,
  },
  profileContentTextBottom: {
    color: '#8c8c8c',
    fontFamily: 'fontSemiBold',
    fontSize: 16,
    paddingLeft: 10,
    // marginBottom: 18,
    marginTop: 20,
  },
  profileContentParent: {
    // width: "100%",
    height: 'auto',
    // backgroundColor: "yellow",
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 10,
  },
  profileContentContainer: {
    // height: "auto",
    // width: "auto",
    backgroundColor: '#f2f2f2',
    // paddingLeft: 10,
    // paddingRight: 10,
    padding: 8,
    borderRadius: 100,
    marginRight: 20,
  },
});
