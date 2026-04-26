import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../../features/home/HomeScreen';
import { OrdersStack } from './OrdersStack';
import { ProfileStack } from './ProfileStack';

const Stack = createNativeStackNavigator();

export const MainStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeTab" component={HomeScreen} />
    <Stack.Screen name="OrdersTab" component={OrdersStack} />
    <Stack.Screen name="ProfileTab" component={ProfileStack} />
  </Stack.Navigator>
);
