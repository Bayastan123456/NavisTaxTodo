import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';
import { useAuthStore } from '../../app/store/useAuthStore';

export const LoginScreen = () => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState(''); // пока только UI, не отправляется
  const navigation = useNavigation<any>();
  const { sendCode, isLoading, clearError } = useAuthStore();

  const handleLogin = async () => {
    clearError();
    try {
      await sendCode(phone);
      navigation.navigate('CodeScreen', { phone, mode: 'login' });
    } catch (e: any) {
      Alert.alert('Ошибка', e.message || 'Не удалось отправить код');
    }
  };

  return (
      <ScreenWrapper style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Войти в аккаунт</Text>
          <Text style={styles.subtitle}>Введите номер и пароль, чтобы продолжить</Text>

          <TextInputField
              placeholder="+996 700 000 000"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
          />
          <TextInputField
              placeholder="Введите пароль"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
          />
          <TouchableOpacity
              style={styles.forgotWrapper}
              onPress={() => navigation.navigate('ForgotPasswordScreen')}
          >
            <Text style={styles.forgotText}>Забыли пароль?</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.footer}>
          <PrimaryButton
              title={isLoading ? 'Отправка...' : 'Продолжить'}
              onPress={handleLogin}
              disabled={!phone || !password || isLoading}
          />
          <TouchableOpacity
              style={styles.createWrapper}
              onPress={() => navigation.navigate('PhoneScreen')}
          >
            <Text style={styles.createText}>
              Еще нет аккаунта? <Text style={styles.createLink}>Создать</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, justifyContent: 'space-between' },
  content: { marginTop: 40 },
  title: { ...Typography.h1, marginBottom: 8 },
  subtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: 24 },
  forgotWrapper: { alignSelf: 'flex-end', marginTop: -8 },
  forgotText: { ...Typography.small, color: Colors.textSecondary },
  footer: { marginBottom: 20 },
  createWrapper: { alignItems: 'center', marginTop: 16 },
  createText: { ...Typography.caption, color: Colors.textSecondary },
  createLink: { color: Colors.primary, fontWeight: '600' },
});