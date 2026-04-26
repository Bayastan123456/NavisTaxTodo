import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';
import { useAuthStore } from '../../app/store/useAuthStore';

export const ForgotPasswordScreen = () => {
  const [phone, setPhone] = useState('');
  const navigation = useNavigation<any>();
  const { sendCode, isLoading, clearError } = useAuthStore();

  const handleNext = async () => {
    clearError();
    try {
      await sendCode(phone);
      navigation.navigate('CodeScreen', { phone, mode: 'forgot' });
    } catch (e: any) {
      Alert.alert('Ошибка', e.message || 'Не удалось отправить код');
    }
  };

  return (
      <ScreenWrapper style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Забыли пароль?</Text>
          <Text style={styles.subtitle}>Введите номер, чтобы восстановить доступ</Text>

          <TextInputField
              placeholder="+996 700 000 000"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              autoFocus
          />
        </View>
        <View style={styles.footer}>
          <PrimaryButton
              title={isLoading ? 'Отправка...' : 'Продолжить'}
              onPress={handleNext}
              disabled={phone.length < 5 || isLoading}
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