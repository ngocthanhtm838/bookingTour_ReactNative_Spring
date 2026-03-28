import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Platform, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {providerRevenueApi} from '../../../api/services';
import DateTimePicker from '@react-native-community/datetimepicker';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const monthStart = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
};

const RevenueScreen = () => {
  const [from, setFrom] = useState(monthStart());
  const [to, setTo] = useState(today());
  const [summary, setSummary] = useState<any>(null);
  const [tourRevenues, setTourRevenues] = useState<any[]>([]);
  const [timeseries, setTimeseries] = useState<any[]>([]);
  const [dateTarget, setDateTarget] = useState<'from' | 'to' | null>(null);

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    try {
      const [sumRes, tourRes, tsRes] = await Promise.all([
        providerRevenueApi.summary(from, to),
        providerRevenueApi.byTours({from, to, page: 0, size: 10}),
        providerRevenueApi.timeseries({from, to}),
      ]);
      setSummary(sumRes.data?.data);
      setTourRevenues(tourRes.data?.data?.content || []);
      setTimeseries(Array.isArray(tsRes.data?.data) ? tsRes.data.data : []);
    } catch {}
  };

  const onDateChange = (_: any, selected?: Date) => {
    setDateTarget(null);
    if (selected) {
      const str = `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, '0')}-${String(selected.getDate()).padStart(2, '0')}`;
      if (dateTarget === 'from') setFrom(str);
      else setTo(str);
    }
  };

  const counts = summary?.bookingCountsByStatus || {};
  const confirmed = counts.CONFIRMED || 0;
  const canceled = counts.CANCELED || 0;
  const rejected = counts.REJECTED || 0;
  const barTotal = Math.max(1, confirmed + canceled + rejected);
  const maxRevenue = Math.max(1, ...tourRevenues.map((t: any) => t.revenue || 0));

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Thống kê doanh thu</Text>

      <View style={styles.dateRow}>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setDateTarget('from')}>
          <Text style={styles.dateText}>Từ: {from}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setDateTarget('to')}>
          <Text style={styles.dateText}>Đến: {to}</Text>
        </TouchableOpacity>
        <Button title="Tải" onPress={loadAll} variant="secondary" style={styles.loadBtn} />
      </View>
      {dateTarget && <DateTimePicker value={new Date()} mode="date" display="default" onChange={onDateChange} />}

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Tổng doanh thu</Text>
        <Text style={styles.cardValue}>{formatVND(summary?.totalRevenue || 0)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Phân bổ trạng thái Booking</Text>
      <View style={styles.stackedBar}>
        <View style={[styles.barSegment, {flex: confirmed, backgroundColor: COLORS.success}]} />
        <View style={[styles.barSegment, {flex: canceled, backgroundColor: COLORS.warning}]} />
        <View style={[styles.barSegment, {flex: rejected, backgroundColor: COLORS.danger}]} />
      </View>
      <View style={styles.legendRow}>
        <Text style={[styles.legend, {color: COLORS.success}]}>● CONFIRMED: {confirmed}</Text>
        <Text style={[styles.legend, {color: COLORS.warning}]}>● CANCELED: {canceled}</Text>
        <Text style={[styles.legend, {color: COLORS.danger}]}>● REJECTED: {rejected}</Text>
      </View>

      <Text style={styles.sectionTitle}>Doanh thu theo Tour</Text>
      {tourRevenues.map((t: any, i: number) => (
        <View key={i} style={styles.barItem}>
          <Text style={styles.barLabel} numberOfLines={1}>{t.tourName} ({t.bookingCount})</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, {width: `${Math.max(5, (t.revenue / maxRevenue) * 100)}%`}]} />
          </View>
          <Text style={styles.barValue}>{formatVND(t.revenue || 0)}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Doanh thu theo ngày</Text>
      {timeseries.map((t: any, i: number) => (
        <View key={i} style={styles.tsRow}>
          <Text style={styles.tsDate}>{t.date}</Text>
          <Text style={styles.tsValue}>{formatVND(t.revenue || 0)}</Text>
        </View>
      ))}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 12},
  dateRow: {flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12},
  dateBtn: {flex: 1, backgroundColor: COLORS.inputBg, borderRadius: SIZES.radius, padding: 10, borderWidth: 1, borderColor: COLORS.border},
  dateText: {fontSize: responsive(12), color: COLORS.text},
  loadBtn: {paddingVertical: 10, paddingHorizontal: 12},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 20, alignItems: 'center', marginBottom: 16},
  cardLabel: {fontSize: SIZES.body, color: COLORS.textLight},
  cardValue: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.primary, marginTop: 4},
  sectionTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text, marginBottom: 8, marginTop: 12},
  stackedBar: {flexDirection: 'row', height: 24, borderRadius: 12, overflow: 'hidden', marginBottom: 8},
  barSegment: {height: '100%'},
  legendRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16},
  legend: {fontSize: responsive(12), fontWeight: '600'},
  barItem: {marginBottom: 10},
  barLabel: {fontSize: responsive(12), color: COLORS.text, marginBottom: 4},
  barBg: {height: 16, backgroundColor: COLORS.border, borderRadius: 8, overflow: 'hidden'},
  barFill: {height: '100%', backgroundColor: COLORS.accent, borderRadius: 8},
  barValue: {fontSize: responsive(12), color: COLORS.primary, fontWeight: '600', marginTop: 2},
  tsRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  tsDate: {fontSize: SIZES.body, color: COLORS.textLight},
  tsValue: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600'},
});

export default RevenueScreen;
