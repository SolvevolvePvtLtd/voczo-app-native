import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { createStackNavigator } from '@react-navigation/stack';

import SplashPage from './auth/splash';
import OtpVerifyPage from './auth/otp';
import LoginPage from './auth/login';
import MainPage, { FoodItemList } from './main';
import Profile from './profile';
import RatingScreen from './orders/rating-screen';
import UseCoupons from './cart/use-coupons';
import { useAuth } from '../context/auth-context';
import { VoczoContext } from '../context/voczo-context';
import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-root-toast';

const ParentStack = createStackNavigator();
const LoginStack = createStackNavigator();

const MainStack = () => {
  const { accessToken } = useAuth();

  const notify = (message: string) => {
    if (Platform.OS != 'android') {
      Toast.show(message, {
        duration: Toast.durations.SHORT,
        position: -120,
        animation: true,
        shadow: false,
        containerStyle: {
          borderRadius: 30,
          padding: 14,
        },
        delay: 0,
      });
    } else {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    }
  };

  return (
    <VoczoContext.Provider value={{ notify }}>
      {accessToken && accessToken.length > 0 ? (
        <>
          <StatusBar
            backgroundColor="white"
            style="dark"
            animated={true}
            translucent={false}
          />
          <ParentStack.Navigator>
            <ParentStack.Screen
              name="MAIN"
              component={MainPage}
              options={{ headerShown: false }}
            />
            <ParentStack.Screen
              name="PROFILE_STACK"
              component={Profile}
              options={{ headerShown: false }}
            />
            <ParentStack.Screen
              name="FOOD_ITEM_LIST"
              component={FoodItemList}
              options={{ headerShown: false }}
            />
            <ParentStack.Screen
              name="ORDER_RATING"
              component={RatingScreen}
              options={{ headerShown: false }}
            />
            <ParentStack.Screen
              name="USE_COUPONS"
              component={UseCoupons}
              options={{ headerShown: false }}
            />
          </ParentStack.Navigator>
        </>
      ) : (
        <LoginStack.Navigator>
          <LoginStack.Screen
            name="SPLASH"
            component={SplashPage}
            options={{
              headerShown: false,
              cardStyleInterpolator: ({ current }) => ({
                cardStyle: {
                  opacity: current.progress,
                },
              }),
            }}
          />
          <LoginStack.Screen
            name="LOGIN"
            component={LoginPage}
            options={{ headerShown: false }}
          />
          <LoginStack.Screen
            name="OTP"
            component={OtpVerifyPage}
            options={{
              headerShown: false,
              cardStyleInterpolator: ({ current }) => ({
                cardStyle: {
                  opacity: current.progress,
                },
              }),
            }}
          />
        </LoginStack.Navigator>
      )}
    </VoczoContext.Provider>
  );
};

export default MainStack;
