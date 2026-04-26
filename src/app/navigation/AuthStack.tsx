import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PhoneScreen } from '../../features/auth/PhoneScreen';
import { CodeScreen } from '../../features/auth/CodeScreen';
import { PasswordScreen } from '../../features/auth/PasswordScreen';
import { NameScreen } from '../../features/auth/NameScreen';
import { LoginScreen } from '../../features/auth/LoginScreen';
import { ForgotPasswordScreen } from '../../features/auth/ForgotPasswordScreen';

const Stack = createNativeStackNavigator();

export const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="PhoneScreen">
    <Stack.Screen name="PhoneScreen" component={PhoneScreen} />
    <Stack.Screen name="CodeScreen" component={CodeScreen} />
    <Stack.Screen name="PasswordScreen" component={PasswordScreen} />
    <Stack.Screen name="NameScreen" component={NameScreen} />
    <Stack.Screen name="LoginScreen" component={LoginScreen} />
    <Stack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);
