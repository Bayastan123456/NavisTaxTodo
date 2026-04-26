import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrdersListScreen } from '../../features/orders/OrdersListScreen';
import { OrderDetailsScreen } from '../../features/orders/OrderDetailsScreen';

const Stack = createNativeStackNavigator();

export const OrdersStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="OrdersListScreen" component={OrdersListScreen} />
    <Stack.Screen name="OrderDetailsScreen" component={OrderDetailsScreen} />
  </Stack.Navigator>
);
