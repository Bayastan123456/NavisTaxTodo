import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';
import { useAuthStore } from '../../app/store/useAuthStore';

export const PhoneScreen = () => {
  const navigation = useNavigation<any>();
  const { sendCode, isLoading, clearError } = useAuthStore();
  const [phone, setPhone] = useState('');

  const handleSubmit = async () => {
    clearError();
    try {
      await sendCode(phone);
      navigation.navigate('CodeScreen', { phone, mode: 'register' });
    } catch (e: any) {
      Alert.alert('Ошибка', e.message || 'Не удалось отправить код');
    }
  };

  return (
      <ScreenWrapper style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Введите номер телефона</Text>
          <Text style={styles.subtitle}>Нужен для связи с водителем и подтверждения заказа</Text>

          <TextInputField
              placeholder="+996 700 000 000"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              autoFocus
          />

          <Text style={styles.terms}>
            Я принимаю условия использования и политику конфиденциальности
          </Text>
        </View>
        <View style={styles.footer}>
          <PrimaryButton
              title={isLoading ? 'Отправка...' : 'Продолжить'}
              onPress={handleSubmit}
              disabled={phone.length < 5 || isLoading}
          />
          <TouchableOpacity style={styles.createWrapper} onPress={() => navigation.navigate('LoginScreen')}>
            <Text style={styles.createText}>Уже есть аккаунт? <Text style={styles.createLink}>Войти</Text></Text>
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
  terms: { ...Typography.small, color: Colors.textSecondary, marginTop: 16 },
  footer: { marginBottom: 20 },
  createWrapper: { alignItems: 'center', marginTop: 16 },
  createText: { ...Typography.caption, color: Colors.textSecondary },
  createLink: { color: Colors.primary, fontWeight: '600' },
});