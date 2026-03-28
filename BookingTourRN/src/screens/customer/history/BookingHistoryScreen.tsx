import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {bookingApi} from '../../../api/services';
import {BookingRecord} from '../../../types';

const cancelBooking = async (bookingId: string, reload: () => void) => {
  Alert.alert('Xác nhận', 'Bạn muốn huỷ booking này?', [
    {text: 'Không'},
    {text: 'Huỷ booking', style: 'destructive', onPress: async () => {
      try {
        await bookingApi.cancel(bookingId);
        Alert.alert('Thành công', 'Đã huỷ booking');
        reload();
      } catch (e: any) {
        Alert.alert('Lỗi', e?.response?.data?.message || 'Huỷ booking thất bại');
      }
    }},
  ]);
};

const STATUSES = ['Tất cả', 'PENDING', 'CONFIRMED', 'CANCELED'];

const BookingHistoryScreen = ({navigation}: any) => {
  const [status, setStatus] = useState('Tất cả');
  const [records, setRecords] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async (s?: string) => {
    setLoading(true);
    const filterStatus = (s || status) === 'Tất cả' ? undefined : (s || status);
    try {
      const res = await bookingApi.myBookings({status: filterStatus, page: 0, size: 20});
      const content = res.data?.data?.content || [];
      setRecords(
        content.map((o: any) => ({
          bookingId: o.bookingId || '',
          tourName: o.tourName || '',
          departureDate: o.departureDate || '',
          totalAmount: o.totalAmount || 0,
          status: o.bookingStatus || o.status || '',
        })),
      );
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const statusColor = (s: string) => {
    if (s === 'CONFIRMED') return COLORS.success;
    if (s === 'PENDING') return COLORS.warning;
    if (s === 'CANCELED') return COLORS.danger;
    return COLORS.textLight;
  };

  return (
    <ScreenWrapper scroll={false}>
      <Text style={styles.title}>Lịch sử đặt chỗ</Text>
      <View style={styles.filterRow}>
        {STATUSES.map(s => (
          <TouchableOpacity
            key={s}
            style={[styles.filterBtn, status === s && styles.filterBtnActive]}
            onPress={() => { setStatus(s); load(s); }}>
            <Text style={[styles.filterText, status === s && styles.filterTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? <LoadingOverlay /> : (
        <FlatList
          data={records}
          keyExtractor={i => i.bookingId}
          ListEmptyComponent={<EmptyState message="Chưa có booking nào" />}
          contentContainerStyle={styles.list}
          renderItem={({item}) => (
            <View style={styles.card}>
              <Text style={styles.tourName}>{item.tourName}</Text>
              <Text style={styles.date}>Khởi hành: {item.departureDate}</Text>
              <View style={styles.cardRow}>
                <Text style={styles.amount}>{formatVND(item.totalAmount)}</Text>
                <Text style={[styles.statusBadge, {backgroundColor: statusColor(item.status)}]}>{item.status}</Text>
              </View>
              {item.status === 'PENDING' && (
                <>
                  <Button
                    title="Thanh toán lại"
                    onPress={() => navigation.navigate('Payment', {bookingId: item.bookingId, amount: item.totalAmount})}
                    variant="outline"
                    style={styles.payBtn}
                  />
                  <Button
                    title="Huỷ booking"
                    onPress={() => cancelBooking(item.bookingId, () => load())}
                    variant="danger"
                    style={styles.payBtn}
                  />
                </>
              )}
              {item.status === 'CONFIRMED' && (
                <Button
                  title="Huỷ booking"
                  onPress={() => cancelBooking(item.bookingId, () => load())}
                  variant="danger"
                  style={styles.payBtn}
                />
              )}
            </View>
          )}
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 12},
  filterRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12},
  filterBtn: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  filterBtnActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  filterText: {fontSize: responsive(12), color: COLORS.text},
  filterTextActive: {color: COLORS.white},
  list: {paddingBottom: 100},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 10},
  tourName: {fontSize: responsive(15), fontWeight: '700', color: COLORS.text, marginBottom: 4},
  date: {fontSize: SIZES.small, color: COLORS.textLight, marginBottom: 8},
  cardRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  amount: {fontSize: responsive(15), fontWeight: '700', color: COLORS.primary},
  statusBadge: {paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12, color: COLORS.white, fontSize: SIZES.small, fontWeight: '700', overflow: 'hidden'},
  payBtn: {marginTop: 8},
});

export default BookingHistoryScreen;
