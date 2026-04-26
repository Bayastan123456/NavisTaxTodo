import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileScreen } from '../../features/profile/ProfileScreen';
import { PersonalDataScreen } from '../../features/profile/PersonalDataScreen';
import { SettingsScreen } from '../../features/profile/SettingsScreen';
import { PaymentMethodsScreen } from '../../features/profile/PaymentMethodsScreen';
import { AddressesScreen } from '../../features/profile/AddressesScreen';
import { SupportChatScreen } from '../../features/profile/SupportChatScreen';
import { PrivacyPolicyScreen } from '../../features/profile/PrivacyPolicyScreen';

const Stack = createNativeStackNavigator();

export const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
    <Stack.Screen name="PersonalDataScreen" component={PersonalDataScreen} />
    <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
    <Stack.Screen name="PaymentMethodsScreen" component={PaymentMethodsScreen} />
    <Stack.Screen name="AddressesScreen" component={AddressesScreen} />
    <Stack.Screen name="SupportChatScreen" component={SupportChatScreen} />
    <Stack.Screen name="PrivacyPolicyScreen" component={PrivacyPolicyScreen} />
  </Stack.Navigator>
);
