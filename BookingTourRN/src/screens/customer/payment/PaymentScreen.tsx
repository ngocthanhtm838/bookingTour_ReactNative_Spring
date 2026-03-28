import React, {useState} from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {paymentApi} from '../../../api/services';

const PaymentScreen = ({navigation, route}: any) => {
  const bookingId = route.params?.bookingId;
  const amount = route.params?.amount || 0;
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expMonth, setExpMonth] = useState('');
  const [expYear, setExpYear] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);

  const goHistory = () => {
    const parent = navigation.getParent?.();
    if (parent?.navigate) parent.navigate('Lịch sử', {screen: 'HistoryMain'});
    else navigation.navigate('HistoryMain');
  };

  const handlePay = async () => {
    if (!bookingId) {
      Alert.alert('Lỗi', 'Thiếu bookingId');
      return;
    }
    if (!cardName || !cardNumber || !expMonth || !expYear || !cvv) {
      Alert.alert('Thông báo', 'Nhập đủ thông tin thẻ');
      return;
    }
    setLoading(true);
    try {
      await paymentApi.creditCard({
        bookingId, amount,
        cardHolderName: cardName, cardNumber,
        expiryMonth: expMonth, expiryYear: expYear, cvv,
      });
      Alert.alert('Thành công', 'Thanh toán thành công', [
        {text: 'OK', onPress: goHistory},
      ]);
    } catch {
      Alert.alert('Lỗi', 'Thanh toán thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Thanh toán</Text>
      <View style={styles.amountBox}>
        <Text style={styles.amountLabel}>Số tiền thanh toán</Text>
        <Text style={styles.amountValue}>{formatVND(amount)}</Text>
      </View>
      <Input label="Tên chủ thẻ" value={cardName} onChangeText={setCardName} placeholder="NGUYEN VAN A" autoCapitalize="characters" />
      <Input label="Số thẻ" value={cardNumber} onChangeText={setCardNumber} placeholder="4111 1111 1111 1111" keyboardType="numeric" />
      <View style={styles.row}>
        <View style={styles.third}>
          <Input label="Tháng" value={expMonth} onChangeText={setExpMonth} placeholder="MM" keyboardType="numeric" maxLength={2} />
        </View>
        <View style={styles.third}>
          <Input label="Năm" value={expYear} onChangeText={setExpYear} placeholder="YY" keyboardType="numeric" maxLength={4} />
        </View>
        <View style={styles.third}>
          <Input label="CVV" value={cvv} onChangeText={setCvv} placeholder="123" keyboardType="numeric" secureTextEntry maxLength={4} />
        </View>
      </View>
      <Button title="Thanh toán" onPress={handlePay} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  amountBox: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 20, alignItems: 'center', marginBottom: 20},
  amountLabel: {fontSize: SIZES.body, color: COLORS.textLight},
  amountValue: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.primary, marginTop: 4},
  row: {flexDirection: 'row', gap: 8},
  third: {flex: 1},
});

export default PaymentScreen;
