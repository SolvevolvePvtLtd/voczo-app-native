import React, { useCallback, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import VzButton from '../../components/common/vz-button';
import CountryTextInput from '../../components/common/country-text-input';
import { useSendOtpMutation } from '../../graphql';
import LogoText from '../../../assets/logo-text.svg';
import { StatusBar } from 'expo-status-bar';
import SystemNavigationBar from 'react-native-system-navigation-bar';

export default function LoginPage({ navigation }: any) {
  const [sendOTP, { data, loading, error }] = useSendOtpMutation();

  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [isKeyboardVisible, setKeyboardVisible] =
    React.useState<boolean>(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardWillShow',
      () => {
        setKeyboardVisible(true); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardWillHide',
      () => {
        setKeyboardVisible(false); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const initiatePhoneLogin = useCallback(async () => {
    try {
      console.log('initiatePhoneLogin', `91${phoneNumber}`);
      const sentOtp = await sendOTP({
        variables: {
          phone: `91${phoneNumber}`,
        },
      });
      console.log('sentOtp', sentOtp);
    } catch (error) {
      console.log('initiatePhoneLogin error', error);
    }
  }, [phoneNumber]);

  useEffect(() => {
    if (!loading && data && data.sendPhoneOtp.status) {
      navigation.navigate('OTP', {
        phoneNumber,
      });
    } else if (!loading && error) {
      console.log('error', error);
    }
  }, [data, phoneNumber, navigation, error, loading]);

  // useEffect(() => {
  //   const navigationColor = async () => {
  //     try {
  //       await SystemNavigationBar.setNavigationColor('#F54748');
  //     } catch (error) {}
  //   };
  //   navigationColor();
  // }, []);

  return (
    <>
      <StatusBar
        backgroundColor="transparent"
        style="dark"
        animated={true}
        translucent={true}
      />
      <KeyboardAvoidingView
        style={styles.parent}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              marginTop: 40,
            }}
          >
            <View style={{ height: 30 }}>
              <LogoText />
            </View>
          </View>
          <View
            style={{
              justifyContent: 'flex-end',
              marginBottom: 30,
            }}
          >
            <CountryTextInput
              isEditable={!loading}
              returnKeyType="done"
              placeholder="Enter mobile number"
              onChangeText={(text: string) => setPhoneNumber(text)}
            />
            <VzButton
              text="Send OTP"
              // backgroundColor="#22110C"
              backgroundColor="#62D243"
              textColor="#fff"
              isLoading={loading}
              onClick={initiatePhoneLogin}
            ></VzButton>

            {!isKeyboardVisible ? (
              <View>
                <View style={styles.divider} />

                <Text style={styles.terms}>
                  By continuing, you agree to our Terms of Service and Privacy
                  Policy
                </Text>
              </View>
            ) : (
              <View />
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    padding: 10,
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'column',
  },
  input: {
    paddingStart: 20,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
  },
  divider: {
    height: 2,
    marginTop: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  terms: {
    textAlign: 'center',
    color: 'rgba(0, 0, 0, 0.7)',
    marginTop: 28,
  },
});
