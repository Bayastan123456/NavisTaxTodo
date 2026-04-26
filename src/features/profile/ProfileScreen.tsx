import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { Card } from '../../shared/components/Card';
import { useUserStore } from '../../app/store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { firstName, lastName } = useUserStore();

  const MenuItem = ({ icon, title, onPress }: { icon: any, title: string, onPress: () => void }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon} size={20} color={Colors.textSecondary} />
      <Text style={styles.menuText}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Профиль</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => navigation.navigate('PersonalDataScreen')}>
          <Card style={styles.userCard}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={32} color={Colors.white} />
            </View>
            <Text style={styles.userName}>{lastName} {firstName}</Text>
            <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
          </Card>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Общие</Text>
        <Card style={styles.menuCard}>
          <MenuItem icon="receipt-outline" title="Мои заказы" onPress={() => navigation.navigate('OrdersTab')} />
          <MenuItem icon="location-outline" title="Мои адреса" onPress={() => navigation.navigate('AddressesScreen')} />
          <MenuItem icon="card-outline" title="Способ оплаты" onPress={() => navigation.navigate('PaymentMethodsScreen')} />
        </Card>

        <Text style={styles.sectionTitle}>Сервис</Text>
        <Card style={styles.menuCard}>
          <MenuItem icon="settings-outline" title="Настройки" onPress={() => navigation.navigate('SettingsScreen')} />
          <MenuItem icon="alert-circle-outline" title="Служба поддержки" onPress={() => navigation.navigate('SupportChatScreen')} />
          <MenuItem icon="person-add-outline" title="Стать сотрудником" onPress={() => Alert.alert('В разработке')} />
        </Card>

      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { padding: 16, borderBottomWidth: 1, borderColor: Colors.surface, alignItems: 'center' },
  headerTitle: { ...Typography.h1 },
  content: { padding: 16 },
  userCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.border, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  userName: { ...Typography.h3, flex: 1 },
  sectionTitle: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 8, marginLeft: 4, marginTop: 8 },
  menuCard: { paddingTop: 8, paddingBottom: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  menuText: { ...Typography.body, flex: 1, marginLeft: 16 },
});
