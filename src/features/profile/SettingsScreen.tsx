import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Switch, Modal, TouchableWithoutFeedback } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { useUserStore } from '../../app/store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const SettingsScreen = () => {
  const navigation = useNavigation<any>();
  const { language, theme, sound, notifications, setLanguage, setTheme, setNotifications } = useUserStore();

  const [langModal, setLangModal] = useState(false);
  const [themeModal, setThemeModal] = useState(false);

  const SettingsItem = ({ title, value, onPress, isSwitch, onToggle, switchValue }: any) => (
    <TouchableOpacity style={styles.settingsItem} onPress={onPress} disabled={isSwitch && !onPress}>
      <Text style={styles.settingsTitle}>{title}</Text>
      <View style={styles.settingsValueRow}>
        {!isSwitch ? (
          <>
            {value && <Text style={styles.settingsValue}>{value}</Text>}
            <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </>
        ) : (
          <Switch value={switchValue} onValueChange={onToggle} trackColor={{ true: Colors.primary, false: Colors.border }} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Настройки</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Общие</Text>
        <SettingsItem title="Язык" value={language} onPress={() => setLangModal(true)} />
        <SettingsItem title="Навигация" value="Яндекс Карты" onPress={() => {}} />
        <SettingsItem title="Тема" value={theme} onPress={() => setThemeModal(true)} />
        <SettingsItem title="Звуки" value={sound} />
        <SettingsItem 
          title="Вибрация на уведомления" 
          isSwitch 
          switchValue={notifications} 
          onToggle={setNotifications} 
        />
        
        <Text style={styles.sectionTitle}>Настройки заказов</Text>
        <SettingsItem 
          title="Виджет при заказе" 
          isSwitch 
          switchValue={true} 
          onToggle={() => {}} 
        />

        <Text style={styles.sectionTitle}>Другое</Text>
        <SettingsItem title="Политика конфиденциальности" onPress={() => navigation.navigate('PrivacyPolicyScreen')} />
        <View style={styles.versionRow}>
          <Text style={styles.versionTitle}>Версия приложения</Text>
          <Text style={styles.versionValue}>171.0, 1.0.7(1)</Text>
        </View>
      </ScrollView>

      {/* Language Modal */}
      <Modal visible={langModal} transparent animationType="slide" onRequestClose={() => setLangModal(false)}>
        <View style={styles.modalBg}>
          <TouchableWithoutFeedback onPress={() => setLangModal(false)}>
            <View style={styles.modalBgOverlay} />
          </TouchableWithoutFeedback>
          <View style={styles.bottomSheetModal}>
            <View style={styles.dragHandle} />
            <Text style={styles.modalTitle}>Язык</Text>
            
            <TouchableOpacity style={styles.sheetOption} activeOpacity={0.8} onPress={() => { setLanguage('Русский'); setTimeout(() => setLangModal(false), 200) }}>
               <Text style={styles.sheetOptionText}>Русский</Text>
               <Switch value={language === 'Русский'} onValueChange={() => { setLanguage('Русский'); setTimeout(() => setLangModal(false), 200) }} trackColor={{ true: Colors.primary }} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.sheetOption} activeOpacity={0.8} onPress={() => { setLanguage('Кыргызча'); setTimeout(() => setLangModal(false), 200) }}>
               <Text style={styles.sheetOptionText}>Кыргызча</Text>
               <Switch value={language === 'Кыргызча'} onValueChange={() => { setLanguage('Кыргызча'); setTimeout(() => setLangModal(false), 200) }} trackColor={{ true: Colors.primary }} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={themeModal} transparent animationType="slide" onRequestClose={() => setThemeModal(false)}>
        <View style={styles.modalBg}>
          <TouchableWithoutFeedback onPress={() => setThemeModal(false)}>
            <View style={styles.modalBgOverlay} />
          </TouchableWithoutFeedback>
          <View style={styles.bottomSheetModal}>
            <View style={styles.dragHandle} />
            <Text style={styles.modalTitle}>Тема</Text>
            
            <TouchableOpacity style={styles.sheetOption} activeOpacity={0.8} onPress={() => { setTheme('Светлая'); setTimeout(() => setThemeModal(false), 200) }}>
               <Text style={styles.sheetOptionText}>Светлая</Text>
               <Switch value={theme === 'Светлая'} onValueChange={() => { setTheme('Светлая'); setTimeout(() => setThemeModal(false), 200) }} trackColor={{ true: Colors.primary }} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.sheetOption} activeOpacity={0.8} onPress={() => { setTheme('Темная'); setTimeout(() => setThemeModal(false), 200) }}>
               <Text style={styles.sheetOptionText}>Темная</Text>
               <Switch value={theme === 'Темная'} onValueChange={() => { setTheme('Темная'); setTimeout(() => setThemeModal(false), 200) }} trackColor={{ true: Colors.primary }} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.sheetOption} activeOpacity={0.8} onPress={() => { setTheme('Системная'); setTimeout(() => setThemeModal(false), 200) }}>
               <Text style={styles.sheetOptionText}>Системная</Text>
               <Switch value={theme === 'Системная'} onValueChange={() => { setTheme('Системная'); setTimeout(() => setThemeModal(false), 200) }} trackColor={{ true: Colors.primary }} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h2, flex: 1, textAlign: 'center' },
  content: { padding: 16 },
  sectionTitle: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 12, marginTop: 16 },
  settingsItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderColor: Colors.surface },
  settingsTitle: { ...Typography.body, color: Colors.text },
  settingsValueRow: { flexDirection: 'row', alignItems: 'center' },
  settingsValue: { ...Typography.body, color: Colors.textSecondary, marginRight: 8 },
  versionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  versionTitle: { ...Typography.body, color: Colors.text },
  versionValue: { ...Typography.small, color: Colors.textSecondary },
  
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalBgOverlay: { ...StyleSheet.absoluteFillObject },
  bottomSheetModal: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
  },
  dragHandle: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: { ...Typography.h2, marginBottom: 16, color: Colors.text },
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceCard,
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 16,
    marginBottom: 8,
  },
  sheetOptionText: { ...Typography.body, color: Colors.text },
});
