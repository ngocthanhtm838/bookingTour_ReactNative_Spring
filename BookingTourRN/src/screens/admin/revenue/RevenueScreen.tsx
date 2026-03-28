import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {adminRevenueApi} from '../../../api/services';
import DateTimePicker from '@react-native-community/datetimepicker';

const AdminRevenueScreen = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [timeseries, setTimeseries] = useState<any[]>([]);
  const [dateTarget, setDateTarget] = useState<'from' | 'to' | null>(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const [sumRes, tsRes] = await Promise.all([
        adminRevenueApi.summary(from || undefined, to || undefined),
        adminRevenueApi.timeseries(from || undefined, to || undefined),
      ]);
      setTotalRevenue(sumRes.data?.data?.totalRevenue || 0);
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

  const maxRev = Math.max(1, ...timeseries.map(t => t.revenue || 0));

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Doanh thu (Admin)</Text>

      <View style={styles.dateRow}>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setDateTarget('from')}>
          <Text style={styles.dateText}>Từ: {from || 'Chọn'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setDateTarget('to')}>
          <Text style={styles.dateText}>Đến: {to || 'Chọn'}</Text>
        </TouchableOpacity>
        <Button title="Tải" onPress={load} variant="secondary" style={styles.loadBtn} />
      </View>
      {dateTarget && <DateTimePicker value={new Date()} mode="date" display="default" onChange={onDateChange} />}

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Tổng doanh thu</Text>
        <Text style={styles.cardValue}>{formatVND(totalRevenue)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Doanh thu theo ngày</Text>
      {timeseries.map((t, i) => (
        <View key={i} style={styles.tsItem}>
          <Text style={styles.tsDate}>{t.date}</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, {width: `${Math.max(5, (t.revenue / maxRev) * 100)}%`}]} />
          </View>
          <Text style={styles.tsValue}>{formatVND(t.revenue || 0)}</Text>
        </View>
      ))}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 12},
  dateRow: {flexDirection: 'row', gap: 6, marginBottom: 12, alignItems: 'center'},
  dateBtn: {flex: 1, backgroundColor: COLORS.inputBg, borderRadius: SIZES.radius, padding: 10, borderWidth: 1, borderColor: COLORS.border},
  dateText: {fontSize: responsive(12), color: COLORS.text},
  loadBtn: {paddingVertical: 10, paddingHorizontal: 12},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 20, alignItems: 'center', marginBottom: 16},
  cardLabel: {fontSize: SIZES.body, color: COLORS.textLight},
  cardValue: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.primary, marginTop: 4},
  sectionTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text, marginBottom: 8},
  tsItem: {marginBottom: 10},
  tsDate: {fontSize: responsive(12), color: COLORS.textLight, marginBottom: 4},
  barBg: {height: 14, backgroundColor: COLORS.border, borderRadius: 7, overflow: 'hidden'},
  barFill: {height: '100%', backgroundColor: COLORS.primary, borderRadius: 7},
  tsValue: {fontSize: responsive(12), color: COLORS.primary, fontWeight: '600', marginTop: 2},
});

export default AdminRevenueScreen;
