import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { TextInputField } from '../../shared/components/TextInputField';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { useUserStore } from '../../app/store/useUserStore';
import { useAuthStore } from '../../app/store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const PersonalDataScreen = () => {
  const navigation = useNavigation<any>();
  const user = useUserStore();
  const logout = useAuthStore(s => s.logout);
  const [logoutModal, setLogoutModal] = useState(false);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Данные</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <TextInputField label="Имя" value={user.firstName} editable={false} />
        <TextInputField label="Фамилия" value={user.lastName} editable={false} />
        <TextInputField label="Номер телефона" value={user.phoneNumber} editable={false} />
        
        <Text style={styles.label}>Мой рейтинг</Text>
        <View style={styles.ratingBox}>
           <Ionicons name="star" size={20} color="#FFD700" />
           <Text style={styles.ratingText}>{user.rating}</Text>
        </View>

        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => setLogoutModal(true)}>
             <View style={styles.iconCircle}>
               <Ionicons name="log-out" size={16} color={Colors.white} />
             </View>
             <Text style={styles.actionText}>Выйти с аккаунта</Text>
             <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => {}}>
             <View style={[styles.iconCircle, { backgroundColor: Colors.danger }]}>
               <Ionicons name="trash" size={16} color={Colors.white} />
             </View>
             <Text style={[styles.actionText, { color: Colors.text }]}>Удалить аккаунт</Text>
             <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={logoutModal} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Выйти с аккаунта?</Text>
            <Text style={styles.modalSub}>Вам придется повторно выполнить авторизацию</Text>
            <View style={styles.modalRow}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <PrimaryButton title="Выйти" type="danger" onPress={logout} />
              </View>
              <View style={{ flex: 1, marginLeft: 8 }}>
                <PrimaryButton title="Отмена" onPress={() => setLogoutModal(false)} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16 },
  label: { ...Typography.small, color: Colors.textSecondary, marginBottom: 8, marginTop: 8 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: 16, borderRadius: 16, marginBottom: 32 },
  ratingText: { ...Typography.body, marginLeft: 8, fontWeight: '600' },
  bottomActions: { marginTop: 16 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  actionText: { ...Typography.body, flex: 1, fontWeight: '500' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalCard: { backgroundColor: Colors.white, borderRadius: 24, padding: 24, width: '100%', alignItems: 'center' },
  modalTitle: { ...Typography.h2, marginBottom: 8 },
  modalSub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center', marginBottom: 24 },
  modalRow: { flexDirection: 'row', width: '100%' },
});
