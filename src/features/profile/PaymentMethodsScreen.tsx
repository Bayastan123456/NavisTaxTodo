import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { Card } from '../../shared/components/Card';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const PaymentMethodsScreen = () => {
  const navigation = useNavigation<any>();
  const [isCash, setIsCash] = useState(false);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Способ оплаты</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <Card style={styles.cardLayout}>
          <TouchableOpacity style={styles.row} onPress={() => setIsCash(false)}>
            <View style={styles.iconBg}>
              <Ionicons name="card" size={20} color={!isCash ? Colors.primary : Colors.textSecondary} />
            </View>
            <Text style={styles.rowTitle}>Оплата переводом</Text>
            <Switch value={!isCash} onValueChange={(val) => { if (!val) setIsCash(true); }} trackColor={{ true: Colors.primary }} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.row} onPress={() => setIsCash(true)}>
            <View style={styles.iconBg}>
              <Ionicons name="cash" size={20} color={isCash ? Colors.primary : Colors.textSecondary} />
            </View>
            <Text style={styles.rowTitle}>Оплата наличкой</Text>
            <Switch value={isCash} onValueChange={setIsCash} trackColor={{ true: Colors.primary }} />
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16 },
  cardLayout: { paddingVertical: 8, paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  iconBg: { width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  rowTitle: { ...Typography.body, flex: 1 },
  divider: { height: 1, backgroundColor: Colors.surface, marginVertical: 4 },
});
