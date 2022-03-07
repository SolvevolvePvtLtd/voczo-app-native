import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import NavBar from '../../components/common/navbar';
import { StatusBar } from 'expo-status-bar';
import OtpInput from '../../components/common/otp-input';
import * as SecureStore from 'expo-secure-store';
import { useSendOtpMutation, useVerifyOtpMutation } from '../../graphql';
import { useAuth } from '../../context/auth-context';
import { useVoczo } from '../../context/voczo-context';

const OtpVerifyPage = ({ route, navigation }: any) => {
  const { phoneNumber } = route.params || {};
  const { setAccessToken, setRefreshToken } = useAuth();
  const { notify } = useVoczo();

  const [otp, setOTP] = useState('');
  const [countDown, setCountDown] = useState(60);
  const [countDownTimer, setCountDownTimer] = useState<NodeJS.Timer>();

  const [
    verifyOTP,
    { data: verifyData, loading: verifyLoading, error: verifyError },
  ] = useVerifyOtpMutation();
  const [sendOTP, { data: sendData, loading: sendLoading, error: sendError }] =
    useSendOtpMutation();

  useEffect(() => {
    startCountDownTimer();
    return () => {
      countDownTimer && clearInterval(countDownTimer);
    };
  }, []);

  const startCountDownTimer = () => {
    setCountDown(60);
    countDownTimer && clearInterval(countDownTimer);
    setCountDownTimer(
      setInterval(() => {
        setCountDown((c) => (c > 0 ? c - 1 : 0));
        if (countDown === 0 && countDownTimer) {
          clearInterval(countDownTimer);
        }
      }, 1000)
    );
  };

  useEffect(() => {
    if (otp.length === 6) {
      verifyPhoneOTP();
    }
  }, [otp]);

  const verifyPhoneOTP = useCallback(async () => {
    try {
      const sentOtp = await verifyOTP({
        variables: {
          phone: `91${phoneNumber}`,
          otp,
        },
      });

      if (
        sentOtp.data?.verifyPhoneOtp.accessToken
        // && sentOtp.data?.verifyPhoneOtp.refreshToken
      ) {
        await saveTokens(
          sentOtp.data?.verifyPhoneOtp.accessToken
          // sentOtp.data.verifyPhoneOtp.refreshToken
        );
      }
      console.log('verifyPhoneOTP', sentOtp);
    } catch (error: any) {
      console.log('verifyPhoneOTP error.message', error.message);
      console.log('verifyPhoneOTP error', error);

      notify(error.message);
    }
  }, [otp, phoneNumber, verifyOTP]);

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

  const saveTokens = async (accessToken: string, refreshToken?: string) => {
    await SecureStore.setItemAsync('accessToken', accessToken);
    await SecureStore.setItemAsync('refreshToken', refreshToken || '');

    setAccessToken(accessToken);
    setRefreshToken(refreshToken || '');
  };

  return (
    <>
      <StatusBar
        backgroundColor="transparent"
        style="dark"
        animated={true}
        translucent={false}
      />
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: '#fff',
          flexDirection: 'column',
        }}
      >
        <KeyboardAvoidingView
          style={styles.parent}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <NavBar title="Enter Verification Code" />
          <View style={styles.container}>
            <Text style={styles.textOtpIntro}>
              We have sent a verification code to
            </Text>
            <Text style={styles.textOtp}>{`+91 ${phoneNumber}`}</Text>

            <OtpInput otpCount={6} setOTP={setOTP} disabled={verifyLoading} />

            <View>
              <View style={styles.otpResendTextContainer}>
                <Text style={styles.textOtpResend}>
                  Didn't receive the code?
                </Text>
                <TouchableOpacity
                  disabled={countDown > 0}
                  onPress={() => {
                    countDown === 0 && initiatePhoneLogin();
                  }}
                >
                  {countDown > 0 ? (
                    <Text
                      style={styles.textOtpResendBtn}
                    >{`Resend in ${countDown} seconds`}</Text>
                  ) : (
                    <Text
                      style={{
                        ...styles.textOtpResendBtn,
                        ...(countDown === 0 && styles.textOtpResendBtnActive),
                      }}
                    >
                      Resend Now
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    padding: 10,
    paddingTop: 30,
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'column',
  },
  textOtpIntro: {
    alignSelf: 'center',
    fontFamily: 'fontRegular',
    fontSize: 18,
  },
  textOtp: {
    alignSelf: 'center',
    fontFamily: 'fontBold',
    fontSize: 18,
  },
  otpResendTime: {
    alignSelf: 'center',
    fontFamily: 'fontSemiBold',
    fontSize: 20,
    marginBottom: 10,
  },
  otpResendTextContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  textOtpResend: {
    fontFamily: 'fontRegular',
    fontSize: 18,
    marginRight: 8,
  },
  textOtpResendBtn: {
    fontFamily: 'fontSemiBold',
    fontSize: 18,
    color: '#c4c4c4',
    marginTop: 5,
  },
  textOtpResendBtnActive: {
    color: '#1188ff',
  },
});

export default OtpVerifyPage;
