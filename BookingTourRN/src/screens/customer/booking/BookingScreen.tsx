import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert, Platform} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {tourApi, bookingApi} from '../../../api/services';
import DateTimePicker from '@react-native-community/datetimepicker';
import {TouchableOpacity} from 'react-native';

const BookingScreen = ({navigation, route}: any) => {
  const tourId = route.params?.tourId;
  const [priceAdult, setPriceAdult] = useState(0);
  const [priceChild, setPriceChild] = useState(0);
  const [date, setDate] = useState('');
  const [showDate, setShowDate] = useState(false);
  const [adultCount, setAdultCount] = useState('1');
  const [childCount, setChildCount] = useState('0');
  const [travelers, setTravelers] = useState<{name: string; type: string}[]>([]);
  const [total, setTotal] = useState(0);
  const [lineAdult, setLineAdult] = useState(0);
  const [lineChild, setLineChild] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tourId) {
      tourApi.detail(tourId).then(res => {
        const d = res.data?.data;
        if (d) {
          setPriceAdult(d.priceAdult || 0);
          setPriceChild(d.priceChild || 0);
        }
      }).catch(() => {});
    }
  }, [tourId]);

  const recalc = () => {
    const a = parseInt(adultCount) || 0;
    const c = parseInt(childCount) || 0;
    const la = a * priceAdult;
    const lc = c * priceChild;
    setLineAdult(la);
    setLineChild(lc);
    setTotal(la + lc);
    const arr: {name: string; type: string}[] = [];
    for (let i = 0; i < a; i++) arr.push({name: '', type: 'ADULT'});
    for (let i = 0; i < c; i++) arr.push({name: '', type: 'CHILD'});
    setTravelers(arr);
  };

  const onDateChange = (_: any, selected?: Date) => {
    setShowDate(Platform.OS === 'ios');
    if (selected) {
      const y = selected.getFullYear();
      const m = String(selected.getMonth() + 1).padStart(2, '0');
      const d = String(selected.getDate()).padStart(2, '0');
      setDate(`${y}-${m}-${d}`);
    }
  };

  const submit = async () => {
    const a = parseInt(adultCount) || 0;
    const c = parseInt(childCount) || 0;
    if (!tourId || !date || a < 1) {
      Alert.alert('Thông báo', 'Nhập đủ thông tin bắt buộc');
      return;
    }
    const travelersData = travelers.filter(t => t.name.trim()).map(t => ({fullName: t.name.trim(), type: t.type}));
    setLoading(true);
    try {
      const res = await bookingApi.create({
        tourId, departureDate: date, adultCount: a, childCount: c,
        paymentMethod: 'CREDIT_CARD', travelers: travelersData,
      });
      const data = res.data?.data;
      const bookingId = data?.bookingId;
      const amount = data?.totalAmount || total;
      navigation.navigate('Payment', {bookingId, amount});
    } catch {
      Alert.alert('Lỗi', 'Tạo booking thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Đặt lịch</Text>

      <TouchableOpacity onPress={() => setShowDate(true)}>
        <Input label="Ngày khởi hành" value={date} placeholder="YYYY-MM-DD" editable={false} pointerEvents="none" />
      </TouchableOpacity>
      {showDate && (
        <DateTimePicker value={new Date()} mode="date" display="default" onChange={onDateChange} minimumDate={new Date()} />
      )}

      <Input label="Số người lớn" value={adultCount} onChangeText={setAdultCount} keyboardType="numeric" />
      <Input label="Số trẻ em" value={childCount} onChangeText={setChildCount} keyboardType="numeric" />
      <Button title="Tính lại" onPress={recalc} variant="secondary" />

      {total > 0 && (
        <View style={styles.breakdown}>
          <Text style={styles.breakdownTitle}>Chi tiết giá</Text>
          <View style={styles.breakRow}>
            <Text style={styles.breakLabel}>Người lớn: {formatVND(priceAdult)} x{adultCount}</Text>
            <Text style={styles.breakValue}>= {formatVND(lineAdult)}</Text>
          </View>
          <View style={styles.breakRow}>
            <Text style={styles.breakLabel}>Trẻ em: {formatVND(priceChild)} x{childCount}</Text>
            <Text style={styles.breakValue}>= {formatVND(lineChild)}</Text>
          </View>
          <View style={[styles.breakRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Tổng:</Text>
            <Text style={styles.totalValue}>{formatVND(total)}</Text>
          </View>
        </View>
      )}

      {travelers.length > 0 && (
        <View style={styles.travelersSection}>
          <Text style={styles.breakdownTitle}>Thông tin hành khách</Text>
          {travelers.map((t, i) => (
            <Input
              key={i}
              placeholder={t.type === 'ADULT' ? `Tên người lớn ${i + 1}` : `Tên trẻ em ${i - (parseInt(adultCount) || 0) + 1}`}
              value={t.name}
              onChangeText={val => {
                const copy = [...travelers];
                copy[i] = {...copy[i], name: val};
                setTravelers(copy);
              }}
            />
          ))}
        </View>
      )}

      <Button title="Đặt lịch" onPress={submit} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  breakdown: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginVertical: 12},
  breakdownTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text, marginBottom: 12},
  breakRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6},
  breakLabel: {fontSize: SIZES.body, color: COLORS.textLight},
  breakValue: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600'},
  totalRow: {borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 8, marginTop: 4},
  totalLabel: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.primary},
  totalValue: {fontSize: SIZES.h3, fontWeight: '800', color: COLORS.primary},
  travelersSection: {marginTop: 8},
});

export default BookingScreen;
