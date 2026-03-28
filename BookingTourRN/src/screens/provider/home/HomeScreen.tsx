import React, {useCallback, useState} from 'react';
import {View, Text, StyleSheet, RefreshControl, ScrollView} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {userApi, providerRevenueApi} from '../../../api/services';
import {formatVND} from '../../../utils/format';
import {useFocusEffect} from '@react-navigation/native';

interface TopTour {
  tourName: string;
  bookingCount: number;
  revenue: number;
}

const STATUS_COLORS: Record<string, string> = {
  CONFIRMED: COLORS.success,
  CANCELED: COLORS.danger,
  REJECTED: COLORS.warning,
};

const STATUS_LABELS: Record<string, string> = {
  CONFIRMED: 'Đã xác nhận',
  CANCELED: 'Đã huỷ',
  REJECTED: 'Từ chối',
};

const HomeScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [username, setUsername] = useState('');
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [topTours, setTopTours] = useState<TopTour[]>([]);

  const load = async () => {
    try {
      const now = new Date();
      const from = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
      const to = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      const [userRes, revenueRes] = await Promise.all([
        userApi.me(),
        providerRevenueApi.summary(from, to),
      ]);

      setUsername(userRes.data.data?.username || userRes.data.data?.fullName || '');
      const rev = revenueRes.data.data;
      setTotalRevenue(rev?.totalRevenue || 0);
      setStatusCounts(rev?.bookingCountsByStatus || {});
      setTopTours(rev?.topTours || []);
    } catch {
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const onRefresh = () => {
    setRefreshing(true);
    load();
  };

  if (loading) return <LoadingOverlay />;

  const total = Object.values(statusCounts).reduce((s, v) => s + v, 0);

  return (
    <ScreenWrapper scroll={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.greeting}>Xin chào Provider, {username}!</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Doanh thu tháng này</Text>
          <Text style={styles.revenue}>{formatVND(totalRevenue)}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Trạng thái booking</Text>
          {total > 0 ? (
            <>
              <View style={styles.barRow}>
                {Object.entries(STATUS_COLORS).map(([key, color]) => {
                  const count = statusCounts[key] || 0;
                  if (count === 0) return null;
                  return (
                    <View key={key} style={[styles.barSegment, {flex: count, backgroundColor: color}]} />
                  );
                })}
              </View>
              <View style={styles.legendRow}>
                {Object.entries(STATUS_COLORS).map(([key, color]) => (
                  <View key={key} style={styles.legendItem}>
                    <View style={[styles.legendDot, {backgroundColor: color}]} />
                    <Text style={styles.legendText}>{STATUS_LABELS[key]}: {statusCounts[key] || 0}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.emptyText}>Chưa có booking</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Top tour</Text>
          {topTours.length > 0 ? topTours.map((t, i) => (
            <View key={i} style={styles.topTourRow}>
              <Text style={styles.topTourName} numberOfLines={1}>{t.tourName} ({t.bookingCount})</Text>
              <Text style={styles.topTourRevenue}>{formatVND(t.revenue)}</Text>
            </View>
          )) : (
            <Text style={styles.emptyText}>Chưa có dữ liệu</Text>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {flexGrow: 1, padding: 16, paddingBottom: 100},
  greeting: {fontSize: SIZES.h2, fontWeight: '700', color: COLORS.primary, marginBottom: responsive(16)},
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: responsive(16),
    marginBottom: responsive(14),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardLabel: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text, marginBottom: responsive(10)},
  revenue: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.success},
  barRow: {flexDirection: 'row', height: responsive(20), borderRadius: 10, overflow: 'hidden', marginBottom: responsive(10)},
  barSegment: {height: '100%'},
  legendRow: {flexDirection: 'row', flexWrap: 'wrap', gap: responsive(12)},
  legendItem: {flexDirection: 'row', alignItems: 'center'},
  legendDot: {width: 10, height: 10, borderRadius: 5, marginRight: 6},
  legendText: {fontSize: SIZES.small, color: COLORS.text},
  topTourRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: responsive(8), borderBottomWidth: 1, borderBottomColor: COLORS.border},
  topTourName: {flex: 1, fontSize: SIZES.body, color: COLORS.text, marginRight: 8},
  topTourRevenue: {fontSize: SIZES.body, fontWeight: '700', color: COLORS.primary},
  emptyText: {fontSize: SIZES.body, color: COLORS.textLight, fontStyle: 'italic'},
});

export default HomeScreen;
