import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { Card } from '../../shared/components/Card';
import { useUserStore } from '../../app/store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const AddressesScreen = () => {
  const navigation = useNavigation<any>();
  const { addresses } = useUserStore();

  const getIcon = (name: string) => {
    if (name === 'Дом') return 'home';
    if (name === 'Работа') return 'briefcase';
    return 'bookmark';
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Мои адреса</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <Card style={{ padding: 8 }}>
          {addresses.map((address) => (
            <TouchableOpacity key={address.id} style={styles.addressItem}>
              <View style={styles.iconBg}>
                <Ionicons name={getIcon(address.name) as any} size={20} color={Colors.textSecondary} />
              </View>
              <Text style={styles.addressName}>{address.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Добавить адрес" onPress={() => {}} />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16, flex: 1 },
  addressItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8 },
  iconBg: { width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  addressName: { ...Typography.body, flex: 1 },
  footer: { padding: 20 },
});
