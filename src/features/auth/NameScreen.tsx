import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';
import { useAuthStore } from '../../app/store/useAuthStore';

export const NameScreen = () => {
  const [name, setName] = useState('');
  const { updateProfile, isLoading } = useAuthStore();

  const handleFinish = async () => {
    try {
      await updateProfile(name.trim());
    } catch (e: any) {
      Alert.alert('Ошибка', e.message || 'Не удалось сохранить имя');
    }
  };

  return (
      <ScreenWrapper style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Как к вам обращаться?</Text>
          <Text style={styles.subtitle}>Нужно для поездки и поддержки</Text>

          <TextInputField
              placeholder="Имя"
              value={name}
              onChangeText={setName}
              autoFocus
          />
        </View>
        <View style={styles.footer}>
          <PrimaryButton
              title={isLoading ? 'Сохранение...' : 'Заказать такси'}
              onPress={handleFinish}
              disabled={!name.trim() || isLoading}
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