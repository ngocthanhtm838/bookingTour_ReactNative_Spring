import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {providerBookingApi} from '../../../api/services';

const STATUSES = ['PENDING', 'CONFIRMED', 'REJECTED', 'CANCELED', 'COMPLETED'];

const ProviderBookingDetailScreen = ({route}: any) => {
  const bookingId = route.params?.bookingId;
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('');

  const loadDetail = async () => {
    try {
      const res = await providerBookingApi.detail(bookingId);
      const d = res.data?.data;
      setBooking(d);
      setSelectedStatus(d?.bookingStatus || '');
    } catch {}
    setLoading(false);
  };

  useEffect(() => { loadDetail(); }, []);

  const changeStatus = async () => {
    if (!selectedStatus) return;
    try {
      await providerBookingApi.changeStatus(bookingId, selectedStatus);
      Alert.alert('Thành công', 'Đã đổi trạng thái');
      loadDetail();
    } catch {
      Alert.alert('Lỗi', 'Đổi trạng thái thất bại');
    }
  };

  if (loading) return <LoadingOverlay />;
  if (!booking) return null;

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Chi tiết đơn đặt</Text>
      <View style={styles.card}>
        <InfoRow label="Tour" value={booking.tourName} />
        <InfoRow label="Ngày" value={booking.departureDate} />
        <InfoRow label="Khách" value={booking.customerName} />
        <InfoRow label="Số vé" value={`${booking.adultCount || 0} NL, ${booking.childCount || 0} TE`} />
        <InfoRow label="Tổng" value={formatVND(booking.totalAmount || 0)} />
        <InfoRow label="Trạng thái" value={booking.bookingStatus} />
      </View>

      <Text style={styles.label}>Đổi trạng thái</Text>
      <View style={styles.statusRow}>
        {STATUSES.map(s => (
          <TouchableOpacity key={s} style={[styles.chip, selectedStatus === s && styles.chipActive]} onPress={() => setSelectedStatus(s)}>
            <Text style={[styles.chipText, selectedStatus === s && styles.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Button title="Áp dụng" onPress={changeStatus} />
    </ScreenWrapper>
  );
};

const InfoRow = ({label, value}: {label: string; value?: string}) => (
  <View style={infoStyles.row}>
    <Text style={infoStyles.label}>{label}</Text>
    <Text style={infoStyles.value}>{value || '-'}</Text>
  </View>
);

const infoStyles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  label: {fontSize: SIZES.body, color: COLORS.textLight},
  value: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600'},
});

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16},
  label: {fontSize: SIZES.body, color: COLORS.primary, marginBottom: 8, fontWeight: '600'},
  statusRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12},
  chip: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  chipActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  chipText: {fontSize: responsive(12), color: COLORS.text},
  chipTextActive: {color: COLORS.white},
});

export default ProviderBookingDetailScreen;
