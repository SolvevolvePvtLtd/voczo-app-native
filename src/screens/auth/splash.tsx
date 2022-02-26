import React, { useCallback, useEffect } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import LogoText from '../../../assets/logo-text.svg';
import { StatusBar } from 'expo-status-bar';
import * as SecureStore from 'expo-secure-store';
import { inject, observer } from 'mobx-react';
import { useAuth } from '../../context/auth-context';

function SplashPage({ navigation }: any) {
  const { setAccessToken, setRefreshToken } = useAuth();

  const verifyLoginStatus = useCallback(async () => {
    let accessToken = await SecureStore.getItemAsync('accessToken');
    let refreshToken = await SecureStore.getItemAsync('refreshToken');

    console.log('verifyLoginStatus', { accessToken, refreshToken });

    if (accessToken) {
      setAccessToken(accessToken);
      setRefreshToken(refreshToken || '');
    } else {
      try {
        navigation.navigate('LOGIN');
        // navigation.reset({
        //   index: 0,
        //   routes: [{ name: 'LOGIN' }],
        // });
      } catch (error) {
        console.log(error);
      }
    }
  }, [navigation]);

  useEffect(() => {
    verifyLoginStatus();
  }, []);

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

export default SplashPage;
