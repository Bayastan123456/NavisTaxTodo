import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';
import { useAuthStore } from '../store/useAuthStore';

export const RootNavigator = () => {
    const { isAuth, initAuth } = useAuthStore();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        initAuth().finally(() => setReady(true));
    }, []);

    if (!ready) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {isAuth ? <MainStack /> : <AuthStack />}
        </NavigationContainer>
    );
};