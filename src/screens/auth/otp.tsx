import React, { useCallback, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  StatusBar as StatusBarNative,
  SafeAreaView,
} from 'react-native';
import VzButton from '../../components/common/vz-button';
import NavBar from '../../components/common/navbar';
import { StatusBar } from 'expo-status-bar';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import OtpInput from '../../components/common/otp-input';
import { Grid } from 'react-native-easy-grid';

export default function OtpVerifyPage({ navigation, number }: any) {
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
            <Text style={styles.textOtp}>{number || '000000000000'}</Text>

            <OtpInput />

            <View>
              <Text style={styles.otpResendTime}>00:25</Text>
              <View style={styles.otpResendTextContainer}>
                <Text style={styles.textOtpResend}>
                  Didn't receive the code?
                </Text>
                <Text style={styles.textOtpResendBtn}>Resend Now</Text>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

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
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  textOtpResend: {
    fontFamily: 'fontRegular',
    fontSize: 16,
    marginRight: 8,
  },
  textOtpResendBtn: {
    fontFamily: 'fontSemiBold',
    fontSize: 16,
    color: '#c4c4c4', // active: #00A0E9
  },
});
