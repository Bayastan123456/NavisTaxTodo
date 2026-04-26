import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../../features/home/HomeScreen';
import { OrdersStack } from './OrdersStack';
import { ProfileStack } from './ProfileStack';
import { Colors } from '../../shared/theme/colors';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: Colors.surface,
          elevation: 0,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName = 'help-circle';
          if (route.name === 'HomeTab') iconName = 'home-outline';
          else if (route.name === 'OrdersTab') iconName = 'receipt-outline';
          else if (route.name === 'ProfileTab') iconName = 'person-outline';
          
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Главная' }} />
      <Tab.Screen name="OrdersTab" component={OrdersStack} options={{ title: 'Заказы' }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'Профиль' }} />
    </Tab.Navigator>
  );
};
