import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../../shared/components/Card';

const PolicySection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <Card style={styles.sectionCard}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </Card>
);

const BulletPoint = ({ text }: { text: string }) => (
  <View style={styles.bulletRow}>
    <View style={styles.bullet} />
    <Text style={styles.text}>{text}</Text>
  </View>
);

export const PrivacyPolicyScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View style={styles.backBtnWrapper}>
           <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtnCircle}>
             <Ionicons name="chevron-back" size={24} color={Colors.text} />
           </TouchableOpacity>
        </View>
        <Text style={styles.headerTitle}>Конфиденциальность</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <PolicySection title="1. Какие данные мы собираем">
          <Text style={styles.text}>В рамках работы приложения eGo.kg могут собираться следующие данные:</Text>
          
          <Text style={styles.subtext}>Персональные данные:</Text>
          <BulletPoint text="имя (при необходимости)" />
          <BulletPoint text="номер телефона" />
          
          <Text style={styles.subtext}>Данные о заказах:</Text>
          <BulletPoint text="история поездок и заказов" />
          <BulletPoint text="адреса отправления и назначения" />
          
          <Text style={styles.subtext}>Технические данные:</Text>
          <BulletPoint text="IP-адрес" />
          <BulletPoint text="модель устройства" />
          <BulletPoint text="операционная система" />
          <BulletPoint text="уникальные идентификаторы устройства" />
          
          <Text style={styles.subtext}>Геолокационные данные:</Text>
          <BulletPoint text="текущее местоположение пользователя (в активном режиме)" />
          <BulletPoint text="фоновая геолокация (только с разрешения пользователя)" />
        </PolicySection>

        <PolicySection title="2. Цели обработки данных">
          <Text style={styles.text}>Собранные данные используются для:</Text>
          <BulletPoint text="предоставления услуг (поиск водителя, выполнение заказа)" />
          <BulletPoint text="обработки и отображения заказов" />
          <BulletPoint text="связи с пользователем (уведомления, звонки)" />
          <BulletPoint text="обеспечения безопасности и предотвращения мошенничества" />
          <BulletPoint text="улучшения работы приложения и пользовательского опыта" />
          <BulletPoint text="оказания технической поддержки" />
        </PolicySection>

        <PolicySection title="3. Передача данных третьим лицам">
          <Text style={styles.text}>В процессе работы сервиса данные могут передаваться:</Text>
          
          <Text style={styles.subtext}>Водителям (таксистам):</Text>
          <BulletPoint text="имя (если используется)" />
          <BulletPoint text="адрес подачи и назначения" />
          
          <Text style={styles.subtext}>Государственным органам:</Text>
          <BulletPoint text="в случаях, предусмотренных законодательством Кыргызской Республики" />
          
          <Text style={styles.subtext}>Техническим сервисам:</Text>
          <BulletPoint text="серверы, системы уведомлений и другие сервисы" />
          <BulletPoint text="передача осуществляется только в объеме, необходимом для работы приложения" />
          
          <Text style={[styles.text, { marginTop: 12 }]}>Компания eGo.kg не продаёт персональные данные третьим лицам.</Text>
        </PolicySection>

        <PolicySection title="4. Хранение и защита данных">
          <BulletPoint text="Данные пользователей хранятся на защищённых серверах" />
          <BulletPoint text="Применяются современные меры безопасности для защиты информации" />
          
          <Text style={styles.subtext}>Срок хранения данных:</Text>
          <BulletPoint text="до достижения целей обработки" />
          <BulletPoint text="либо в соответствии с требованиями законодательства" />
          
          <Text style={styles.subtext}>После удаления аккаунта:</Text>
          <BulletPoint text="часть данных может сохраняться, если это требуется по закону (например, данные о финансовых операциях)" />
        </PolicySection>

        <PolicySection title="5. Права пользователя">
          <Text style={styles.text}>Пользователь имеет право:</Text>
          <BulletPoint text="ознакомиться с данной Политикой конфиденциальности" />
          <BulletPoint text="дать или отозвать согласие на обработку данных" />
          <BulletPoint text="управлять разрешениями (например, доступ к геолокации)" />
          <BulletPoint text="удалить свой аккаунт" />
        </PolicySection>

        <PolicySection title="6. Доступ к политике конфиденциальности">
          <Text style={styles.text}>Политика конфиденциальности:</Text>
          <BulletPoint text="доступна при регистрации пользователя" />
          <BulletPoint text="доступна в настройках приложения" />
          <BulletPoint text="может быть открыта по ссылке в любое время" />
          
          <Text style={[styles.text, { marginTop: 12 }]}>Перед регистрацией пользователь обязан подтвердить согласие с данной политикой (через чекбокс или кнопку).</Text>
        </PolicySection>

        <PolicySection title="7. Заключительные положения">
          <Text style={styles.text}>Политика конфиденциальности направлена на обеспечение прозрачности обработки данных пользователей и соответствует требованиям законодательства Кыргызской Республики, а также правилам платформ App Store и Google Play.</Text>
        </PolicySection>

      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
  },
  backBtnWrapper: { width: 44 },
  backBtnCircle: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: Colors.white, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16, paddingBottom: 40, backgroundColor: Colors.surface },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  sectionTitle: { ...Typography.h3, marginBottom: 12, color: Colors.text },
  text: { ...Typography.body, color: Colors.text, marginBottom: 8, lineHeight: 22 },
  subtext: { ...Typography.body, color: Colors.text, marginTop: 12, marginBottom: 8 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6, marginLeft: 8 },
  bullet: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.text, marginTop: 10, marginRight: 8 },
});
