import React from 'react';
import { View, StyleSheet, Text, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Colors } from '../../shared/theme/colors';
import { Typography } from '../../shared/theme/typography';
import { Card } from '../../shared/components/Card';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

export const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <View style={styles.mapMock}>
          <Text style={styles.mapText}>Карта загружается...</Text>
        </View>
        
        <View style={styles.userMarker}>
          <Ionicons name="person" size={20} color={Colors.white} />
        </View>

        <TouchableOpacity style={styles.profileBtn} onPress={() => navigation.navigate('ProfileTab')}>
          <Ionicons name="person" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSheet}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Card style={styles.statusCard}>
            <View style={styles.statusRow}>
              <Ionicons name="car" size={32} color={Colors.text} />
              <View style={styles.statusTexts}>
                <Text style={styles.statusTitle}>Осталось ехать 12 мин</Text>
                <Text style={styles.statusSub}>01 340ASV серый Hyundai Sonata</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={Colors.textSecondary} />
            </View>
          </Card>

          <TouchableOpacity style={styles.searchBox} onPress={() => navigation.navigate('OrdersTab')}>
            <Ionicons name="search" size={20} color={Colors.textSecondary} />
            <Text style={styles.searchText}>Куда едем?</Text>
          </TouchableOpacity>

          <View style={styles.quickAddresses}>
            <TouchableOpacity style={styles.quickBadge}>
              <Ionicons name="home" size={16} color={Colors.primary} />
              <Text style={styles.quickText}>Домой</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickBadge}>
              <Ionicons name="briefcase" size={16} color={Colors.primary} />
              <Text style={styles.quickText}>На работу</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.banners}>
             <TouchableOpacity style={[styles.banner, { backgroundColor: '#FFE4E1' }]}>
               <Text style={styles.bannerTitle}>Доставка</Text>
               <Text style={styles.bannerSub}>Экономим ваше время и деньги</Text>
             </TouchableOpacity>
             <TouchableOpacity style={[styles.banner, { backgroundColor: '#E0F7FA' }]}>
               <Text style={styles.bannerTitle}>Такси</Text>
             </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surface },
  mapContainer: { flex: 1, position: 'relative' },
  mapMock: { flex: 1, backgroundColor: '#EAEAEA', justifyContent: 'center', alignItems: 'center' },
  mapText: { color: Colors.textSecondary, fontWeight: '500' },
  userMarker: { position: 'absolute', top: '50%', left: '50%', width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginLeft: -20, marginTop: -20, borderWidth: 3, borderColor: 'rgba(108, 92, 231, 0.3)'},
  profileBtn: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  
  bottomSheet: {
    height: height * 0.45,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  statusCard: {
    backgroundColor: Colors.white,
    padding: 0,
    paddingVertical: 4,
    shadowOpacity: 0,
    elevation: 0,
    borderBottomWidth: 1,
    borderColor: Colors.surface,
    marginBottom: 16,
    borderRadius: 0,
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  statusTexts: { flex: 1, marginLeft: 16 },
  statusTitle: { ...Typography.h3, marginBottom: 4 },
  statusSub: { ...Typography.small, color: Colors.textSecondary },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  searchText: { ...Typography.body, color: Colors.textSecondary, marginLeft: 12 },

  quickAddresses: { flexDirection: 'row', marginBottom: 24 },
  quickBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceCard, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 12 },
  quickText: { ...Typography.small, marginLeft: 8, fontWeight: '500' },

  banners: { flexDirection: 'row', justifyContent: 'space-between' },
  banner: { flex: 1, padding: 16, borderRadius: 16, marginRight: 10, minHeight: 100 },
  bannerTitle: { ...Typography.h3, marginBottom: 8, color: Colors.text },
  bannerSub: { ...Typography.small, color: Colors.textSecondary },
});
