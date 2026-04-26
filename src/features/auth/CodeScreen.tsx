import React, { useState, useRef, useEffect } from 'react';
import {View, StyleSheet, Text, TouchableWithoutFeedback, Alert, TouchableOpacity} from 'react-native';
import { TextInput } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { PinCodeInput } from '../../shared/components/PinCodeInput';
import { Typography } from '../../shared/theme/typography';
import { Colors } from '../../shared/theme/colors';
import { useAuthStore } from '../../app/store/useAuthStore';

export const CodeScreen = () => {
  const [code, setCode] = useState('');
  const [resendSeconds, setResendSeconds] = useState(60);
  const [sending, setSending] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const phone: string = route.params?.phone ?? '';
  const mode: string = route.params?.mode ?? 'register';

  const { verifyCode, sendCode, isLoading } = useAuthStore();

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const t = setTimeout(() => setResendSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendSeconds]);

  const handleCodeChange = (text: string) => {
    const numeric = text.replace(/[^0-9]/g, '');
    setCode(numeric);
    if (numeric.length === 4) handleVerify(numeric);
  };

  const handleVerify = async (finalCode: string) => {
    try {
      const { isNewUser } = await verifyCode(phone, finalCode);

      if (mode === 'forgot') {
        navigation.navigate('PasswordScreen', { mode: 'forgot' });
        return;
      }

      if (mode === 'register' && isNewUser) {
        navigation.navigate('PasswordScreen', { mode: 'register' });
        return;
      }

    } catch (e: any) {
      setCode('');
      Alert.alert('Ошибка', e.message || 'Неверный код. Попробуйте снова.');
    }
  };

  const handleResend = async () => {
    if (resendSeconds > 0 || sending) return;
    setSending(true);
    try {
      await sendCode(phone);
      setResendSeconds(60);
      setCode('');
    } catch (e: any) {
      Alert.alert('Ошибка', e.message || 'Не удалось отправить код');
    } finally {
      setSending(false);
    }
  };

  const resendLabel = resendSeconds > 0
      ? `Запросить повторно через ${String(Math.floor(resendSeconds / 60)).padStart(1, '0')}:${String(resendSeconds % 60).padStart(2, '0')}`
      : sending ? 'Отправка...' : 'Запросить повторно';

  return (
      <ScreenWrapper style={styles.container}>
        <TouchableWithoutFeedback onPress={() => inputRef.current?.focus()}>
          <View style={styles.content}>
            <Text style={styles.title}>Введите код подтверждения</Text>
            <Text style={styles.subtitle}>На ваш номер отправлено СМС с кодом подтверждения</Text>

            <PinCodeInput code={code} length={4} />

            <TextInput
                ref={inputRef}
                style={styles.hiddenInput}
                value={code}
                onChangeText={handleCodeChange}
                keyboardType="numeric"
                maxLength={4}
                autoFocus
                editable={!isLoading}
            />

            <TouchableOpacity onPress={handleResend} disabled={resendSeconds > 0 || sending}>
              <Text style={[styles.resend, resendSeconds > 0 && styles.resendDisabled]}>
                {resendLabel}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  content: { marginTop: 40 },
  title: { ...Typography.h1, marginBottom: 8 },
  subtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: 24 },
  hiddenInput: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  resend: { ...Typography.body, color: Colors.primary, marginTop: 16 },
  resendDisabled: { color: Colors.textSecondary },
});