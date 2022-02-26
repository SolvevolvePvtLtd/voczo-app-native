import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import fontLoader from './src/components/common/font-loader';
import { navigationRef } from './src/navigation/root-navigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ApolloProvider } from '@apollo/client';
import client from './src/graphql/ApolloProvider';
import SplashPage from './src/screens/auth/splash';
import MainStack from './src/screens';
import { AuthContext } from './src/context/auth-context';
import { RootSiblingParent } from 'react-native-root-siblings';
import Toast from 'react-native-root-toast';
import { Platform, ToastAndroid } from 'react-native';

const App = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const [accessToken, setAccessToken] = useState('');
  const [refreshToken, setRefreshToken] = useState('');

  const loadFonts = async () => {
    await fontLoader();
    setFontsLoaded(true);
  };

  useEffect(() => {
    loadFonts();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        setAccessToken,
        refreshToken,
        setRefreshToken,
      }}
    >
      {fontsLoaded ? (
        <GestureHandlerRootView style={{ width: '100%', height: '100%' }}>
          <ApolloProvider client={client}>
            <RootSiblingParent>
              <NavigationContainer ref={navigationRef}>
                <StatusBar
                  backgroundColor="transparent"
                  style="light"
                  animated={true}
                  translucent={true}
                />
                <MainStack />
              </NavigationContainer>
            </RootSiblingParent>
          </ApolloProvider>
        </GestureHandlerRootView>
      ) : (
        <SplashPage />
      )}
    </AuthContext.Provider>
  );
};

export default App;
