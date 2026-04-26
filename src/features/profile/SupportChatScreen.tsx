import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const SupportChatScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Служба поддержки</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.content}>
        <Text style={styles.welcomeInfo}>Здравствуйте! Как мы можем помочь?</Text>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16, flex: 1, justifyContent: 'center', alignItems: 'center' },
  welcomeInfo: { ...Typography.body, color: Colors.textSecondary },
});
