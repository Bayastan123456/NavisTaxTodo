import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';


export const PasswordScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const mode: string = route.params?.mode ?? 'register';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const isRegister = mode === 'register';

  const handleNext = () => {
    if (password.length < 6) {
      Alert.alert('Ошибка', 'Пароль должен быть не менее 6 символов');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Ошибка', 'Пароли не совпадают');
      return;
    }

    if (isRegister) {
      navigation.navigate('NameScreen');
    } else {
      navigation.navigate('LoginScreen');
    }
  };

  return (
      <ScreenWrapper style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>
            {isRegister ? 'Придумайте пароль' : 'Придумайте новый пароль'}
          </Text>
          <Text style={styles.subtitle}>
            {isRegister
                ? 'Нужен для входа и защиты аккаунта'
                : 'Он будет использоваться для входа в аккаунт'}
          </Text>

          <TextInputField
              placeholder="Пароль"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoFocus
          />
          <TextInputField
              placeholder="Повторите пароль"
              value={confirm}
              onChangeText={setConfirm}
              secureTextEntry
          />
        </View>
        <View style={styles.footer}>
          <PrimaryButton
              title="Заказать такси"
              onPress={handleNext}
              disabled={!password || !confirm}
          />
        </View>
      </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, justifyContent: 'space-between' },
  content: { marginTop: 40 },
  title: { ...Typography.h1, marginBottom: 8 },
  subtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: 24 },
  footer: { marginBottom: 20 },
});