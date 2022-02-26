import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginPage from './login';
import OtpCheckPage from './otp';
import { StatusBar } from 'expo-status-bar';

const AuthStack = createStackNavigator();

export default function AuthPage() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
                name="LOGIN"
                component={LoginPage}
                options={{ headerShown: false }}
            />
      <AuthStack.Screen
        name="OTP"
        component={OtpCheckPage}
        options={{ headerShown: false }}
      />
    </AuthStack.Navigator>
  );
}

const styles = StyleSheet.create({
  groceriesParentView: {
    height: '100%',
    width: '100%',
    backgroundColor: 'red',
  },
});
