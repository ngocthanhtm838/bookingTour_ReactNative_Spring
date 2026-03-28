import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {providerBookingApi, providerTourApi} from '../../../api/services';

const STATUS_LIST = ['Tất cả', 'PENDING', 'CONFIRMED', 'REJECTED', 'CANCELED', 'COMPLETED'];

const ProviderBookingsScreen = ({navigation}: any) => {
  const [tourMap, setTourMap] = useState<{name: string; id: string}[]>([]);
  const [selectedTour, setSelectedTour] = useState('Tất cả');
  const [status, setStatus] = useState('Tất cả');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    providerTourApi.list({page: 0, size: 50}).then(res => {
      const content = res.data?.data?.content || [];
      setTourMap(content.map((t: any) => ({name: t.name, id: t.tourId})));
    }).catch(() => {});
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    const tourId = selectedTour === 'Tất cả' ? undefined : tourMap.find(t => t.name === selectedTour)?.id;
    const st = status === 'Tất cả' ? undefined : status;
    try {
      const res = await providerBookingApi.list({tourId, status: st, page: 0, size: 20});
      setBookings(res.data?.data?.content || []);
    } catch {}
    setLoading(false);
  };

  return (
    <ScreenWrapper scroll={false}>
      <Text style={styles.title}>Đơn đặt chỗ</Text>
      <View style={styles.statusRow}>
        {STATUS_LIST.map(s => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => setStatus(s)}>
            <Text style={[styles.chipText, status === s && styles.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Button title="Lọc" onPress={load} variant="secondary" />

      {loading ? <LoadingOverlay /> : (
        <FlatList
          data={bookings}
          keyExtractor={i => i.bookingId}
          ListEmptyComponent={<EmptyState />}
          contentContainerStyle={{paddingBottom: 100}}
          renderItem={({item}) => (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProviderBookingDetail', {bookingId: item.bookingId})}>
              <Text style={styles.cardName}>{item.tourName}</Text>
              <Text style={styles.cardDate}>{item.departureDate}</Text>
              <View style={styles.cardRow}>
                <Text style={styles.cardAmount}>{formatVND(item.totalAmount || 0)}</Text>
                <Text style={styles.cardStatus}>{item.bookingStatus}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 8},
  statusRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8},
  chip: {paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  chipActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  chipText: {fontSize: responsive(11), color: COLORS.text},
  chipTextActive: {color: COLORS.white},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14, marginBottom: 8},
  cardName: {fontSize: responsive(14), fontWeight: '700', color: COLORS.text},
  cardDate: {fontSize: responsive(12), color: COLORS.textLight, marginTop: 2},
  cardRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 8},
  cardAmount: {fontSize: responsive(14), fontWeight: '700', color: COLORS.primary},
  cardStatus: {fontSize: responsive(12), fontWeight: '600', color: COLORS.accent},
});

export default ProviderBookingsScreen;
