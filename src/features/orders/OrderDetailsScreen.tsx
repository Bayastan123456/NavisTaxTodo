import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { Card } from '../../shared/components/Card';
import { useOrdersStore } from '../../app/store/useOrdersStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export const OrderDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const orderId = route.params?.orderId;
  const { orders } = useOrdersStore();
  const order = orders.find(o => o.id === orderId);

  if (!order) return null;

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{order.type === 'taxi' ? 'Такси' : 'Доставка'}, 09:10</Text>
        <Ionicons name="information-circle-outline" size={24} color={Colors.text} />
      </View>

      <ScrollView style={styles.content}>
        <Card style={styles.routeCard}>
          <View style={styles.routeRow}>
            <View style={styles.routeIconLine}>
              <Ionicons name="flag" size={16} color={Colors.text} />
              <View style={styles.lineDashed} />
              <Ionicons name="location" size={16} color={Colors.text} />
            </View>
            <View style={styles.routeTexts}>
              <View style={styles.addressBlock}>
                <Text style={styles.addressLabel}>Откуда</Text>
                <Text style={styles.addressValue}>{order.from}</Text>
              </View>
              <View style={styles.addressBlock}>
                <Text style={styles.addressLabel}>Куда</Text>
                <Text style={styles.addressValue}>{order.to}</Text>
              </View>
            </View>
          </View>
          <View style={styles.orderFooter}>
            <Text style={styles.orderMeta}>{order.timeEstimate} • {order.classBadge}</Text>
            <Text style={styles.orderPrice}>{order.price}</Text>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Детали</Text>
        <Card style={styles.detailsCard}>
           <Text style={styles.label}>{order.type === 'taxi' ? 'Водитель' : 'Курьер'}</Text>
           <Text style={styles.value}>{order.driver.name}</Text>
           
           <Text style={[styles.label, { marginTop: 16 }]}>{order.type === 'taxi' ? 'Автомобиль' : 'Способ доставки'}</Text>
           <Text style={styles.value}>{order.driver.carName}</Text>
        </Card>

        <Card style={styles.actionCard}>
           <TouchableOpacity style={styles.actionRow}>
             <View style={styles.iconCircle}>
               <Ionicons name="call" size={16} color={Colors.white} />
             </View>
             <Text style={styles.actionTitle}>Позвонить {order.type === 'taxi' ? 'водителю' : 'курьеру'}</Text>
             <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
           </TouchableOpacity>
        </Card>

        <Card style={styles.actionCard}>
           <TouchableOpacity style={styles.actionRow}>
             <View style={[styles.iconCircle, { backgroundColor: Colors.danger }]}>
               <Ionicons name="trash" size={16} color={Colors.white} />
             </View>
             <Text style={styles.actionTitle}>Удалить запись</Text>
             <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
           </TouchableOpacity>
        </Card>

      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface, justifyContent: 'space-between' },
  backBtn: { padding: 4 },
  headerTitle: { ...Typography.h3, flex: 1, textAlign: 'center' },
  content: { padding: 16 },
  
  routeCard: { padding: 16, marginBottom: 24 },
  routeRow: { flexDirection: 'row' },
  routeIconLine: { alignItems: 'center', marginRight: 12 },
  lineDashed: { width: 1, flex: 1, backgroundColor: Colors.border, marginVertical: 4 },
  routeTexts: { flex: 1 },
  addressBlock: { marginBottom: 16 },
  addressLabel: { ...Typography.small, color: Colors.textSecondary },
  addressValue: { ...Typography.body, marginTop: 2 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: Colors.surface, paddingTop: 12, marginTop: 4 },
  orderMeta: { ...Typography.small, color: Colors.textSecondary },
  orderPrice: { ...Typography.h3, fontWeight: '700' },

  sectionTitle: { ...Typography.h3, marginBottom: 12, color: Colors.text },
  detailsCard: { marginBottom: 16 },
  label: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 4 },
  value: { ...Typography.body, color: Colors.text },

  actionCard: { padding: 12, paddingVertical: 16 },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  actionTitle: { ...Typography.body, flex: 1, fontWeight: '500' },
});
