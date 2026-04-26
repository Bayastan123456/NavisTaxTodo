import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { Card } from '../../shared/components/Card';
import { ScreenWrapper } from '../../shared/components/ScreenWrapper';
import { useOrdersStore } from '../../app/store/useOrdersStore';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const OrdersListScreen = () => {
  const [filter, setFilter] = useState<'all' | 'taxi' | 'delivery'>('all');
  const { orders } = useOrdersStore();
  const navigation = useNavigation<any>();

  const filteredOrders = orders.filter(o => filter === 'all' || o.type === filter);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Мои заказы</Text>
      </View>

      <View style={styles.tabsRow}>
        <TouchableOpacity 
          style={[styles.tabBtn, filter === 'all' && styles.tabBtnActive]} 
          onPress={() => setFilter('all')}>
          <Text style={[styles.tabText, filter === 'all' && styles.tabTextActive]}>Всё</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabBtn, filter === 'taxi' && styles.tabBtnActive]} 
          onPress={() => setFilter('taxi')}>
          <Text style={[styles.tabText, filter === 'taxi' && styles.tabTextActive]}>Такси</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabBtn, filter === 'delivery' && styles.tabBtnActive]} 
          onPress={() => setFilter('delivery')}>
          <Text style={[styles.tabText, filter === 'delivery' && styles.tabTextActive]}>Доставка</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filteredOrders.map((order, idx) => {
           return (
             <View key={order.id}>
               {idx === 0 || orders[idx - 1]?.date !== order.date ? (
                 <Text style={styles.dateHeader}>{order.date}</Text>
               ) : null}
               
               <TouchableOpacity onPress={() => navigation.navigate('OrderDetailsScreen', { orderId: order.id })}>
                 <Card style={styles.orderCard}>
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
               </TouchableOpacity>
             </View>
           )
        })}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: Colors.surface },
  headerTitle: { ...Typography.h1, flex: 1 },
  tabsRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12 },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: Colors.surface, marginRight: 8 },
  tabBtnActive: { backgroundColor: Colors.primary },
  tabText: { ...Typography.body, color: Colors.textSecondary },
  tabTextActive: { color: Colors.white, fontWeight: '600' },
  list: { padding: 16 },
  dateHeader: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 8, marginTop: 8 },
  orderCard: { padding: 16 },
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
});
