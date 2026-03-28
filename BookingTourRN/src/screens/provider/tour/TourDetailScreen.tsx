import React, {useState, useEffect, useRef} from 'react';
import {View, Text, Image, ScrollView, StyleSheet, Dimensions, Alert, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND, formatDateTime} from '../../../utils/format';
import {providerTourApi, tourApi} from '../../../api/services';

const {width} = Dimensions.get('window');
const STATUSES = ['ACTIVE', 'HIDDEN', 'SUSPENDED', 'REMOVED'];

const ProviderTourDetailScreen = ({navigation, route}: any) => {
  const tourId = route.params?.tourId;
  const [tour, setTour] = useState<any>(null);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showStatusPicker, setShowStatusPicker] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => { loadDetail(); loadFeedbacks(); });
    return unsub;
  }, [navigation]);

  const loadDetail = async () => {
    try {
      const res = await providerTourApi.detail(tourId);
      setTour(res.data?.data);
    } catch {}
    setLoading(false);
  };

  const loadFeedbacks = async () => {
    try {
      const res = await tourApi.feedbacks(tourId, 0, 20);
      setFeedbacks(res.data?.data?.content || []);
    } catch {}
  };

  const applyStatus = async () => {
    if (!selectedStatus) return;
    try {
      await providerTourApi.changeStatus(tourId, selectedStatus);
      Alert.alert('Thành công', 'Đã đổi trạng thái');
      setShowStatusPicker(false);
      loadDetail();
    } catch {
      Alert.alert('Lỗi', 'Đổi trạng thái thất bại');
    }
  };

  if (loading) return <LoadingOverlay />;
  if (!tour) return null;

  return (
    <ScreenWrapper>
      {tour.images?.length > 0 && (
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={styles.slider}>
          {tour.images.map((uri: string, i: number) => (
            <Image key={i} source={{uri}} style={styles.sliderImg} />
          ))}
        </ScrollView>
      )}
      <Text style={styles.name}>{tour.name}</Text>
      <Text style={styles.category}>{tour.categoryName}</Text>
      <Text style={styles.meta}>{tour.departurePlace} • {tour.durationDays} ngày</Text>
      <Text style={styles.price}>{formatVND(tour.priceAdult)}</Text>
      <Text style={styles.desc}>{tour.description}</Text>

      <View style={styles.actions}>
        <Button title="Đổi trạng thái" onPress={() => setShowStatusPicker(!showStatusPicker)} variant="secondary" />
        <Button title="Chỉnh sửa" onPress={() => navigation.navigate('ProviderEditTour', {tourId})} variant="outline" />
        <Button title="Xoá tour" onPress={() => {
          Alert.alert('Xác nhận', 'Bạn muốn xoá tour này?', [
            {text: 'Huỷ'},
            {text: 'Xoá', style: 'destructive', onPress: async () => {
              try {
                await providerTourApi.delete(tourId);
                Alert.alert('Thành công', 'Đã xoá tour');
                navigation.goBack();
              } catch { Alert.alert('Lỗi', 'Xoá tour thất bại'); }
            }},
          ]);
        }} variant="danger" />
      </View>

      {showStatusPicker && (
        <View style={styles.statusPicker}>
          {STATUSES.map(s => (
            <TouchableOpacity key={s} style={[styles.statusBtn, selectedStatus === s && styles.statusBtnActive]} onPress={() => setSelectedStatus(s)}>
              <Text style={[styles.statusText, selectedStatus === s && styles.statusTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
          <Button title="Áp dụng" onPress={applyStatus} />
        </View>
      )}

      <Text style={styles.sectionTitle}>Đánh giá ({feedbacks.length})</Text>
      {feedbacks.map((fb: any, i: number) => (
        <View key={i} style={styles.fbItem}>
          <Text style={styles.fbName}>{fb.userName || fb.customerName || 'Ẩn danh'} • {fb.rating}/5★</Text>
          <Text style={styles.fbComment}>{fb.comment}</Text>
        </View>
      ))}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  slider: {height: responsive(200), borderRadius: SIZES.radius, overflow: 'hidden', marginBottom: 12},
  sliderImg: {width: width - 32, height: responsive(200), resizeMode: 'cover'},
  name: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 4},
  category: {fontSize: SIZES.body, color: COLORS.accent, marginBottom: 4},
  meta: {fontSize: SIZES.body, color: COLORS.textLight, marginBottom: 4},
  price: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.primary, marginBottom: 12},
  desc: {fontSize: SIZES.body, color: COLORS.text, lineHeight: 22, marginBottom: 16},
  actions: {gap: 6, marginBottom: 16},
  statusPicker: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 12, marginBottom: 16},
  statusBtn: {paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, backgroundColor: COLORS.inputBg, marginBottom: 6},
  statusBtnActive: {backgroundColor: COLORS.primary},
  statusText: {color: COLORS.text, textAlign: 'center'},
  statusTextActive: {color: COLORS.white, fontWeight: '700'},
  sectionTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text, marginBottom: 12, marginTop: 8},
  fbItem: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 12, marginBottom: 8},
  fbName: {fontSize: responsive(13), fontWeight: '600', color: COLORS.primary, marginBottom: 4},
  fbComment: {fontSize: SIZES.body, color: COLORS.text},
});

export default ProviderTourDetailScreen;
