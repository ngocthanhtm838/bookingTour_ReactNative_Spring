import React, {useState, useEffect} from 'react';
import {View, Text, Image, ScrollView, StyleSheet, Dimensions, TouchableOpacity, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND, formatDateTime} from '../../../utils/format';
import {adminTourApi, tourApi, adminFeedbackApi} from '../../../api/services';

const {width} = Dimensions.get('window');
const STATUSES = ['ACTIVE', 'HIDDEN', 'SUSPENDED', 'REMOVED'];

const AdminTourDetailScreen = ({route}: any) => {
  const tourId = route.params?.tourId;
  const [tour, setTour] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [showStatus, setShowStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  const loadDetail = () => {
    adminTourApi.detail(tourId).then(res => setTour(res.data?.data)).catch(() => {}).finally(() => setLoading(false));
  };

  const loadFeedbacks = () => {
    tourApi.feedbacks(tourId, 0, 50).then(res => {
      setFeedbacks(res.data?.data?.content || []);
    }).catch(() => {});
  };

  useEffect(() => { loadDetail(); loadFeedbacks(); }, []);

  const applyStatus = async () => {
    if (!selectedStatus) return;
    try {
      await adminTourApi.changeStatus(tourId, selectedStatus);
      Alert.alert('Thành công', 'Đã đổi trạng thái');
      setShowStatus(false);
      loadDetail();
    } catch {
      Alert.alert('Lỗi', 'Đổi trạng thái thất bại');
    }
  };

  const deleteFeedback = (fbId: string) => {
    Alert.alert('Xác nhận', 'Xoá đánh giá này?', [
      {text: 'Huỷ'},
      {text: 'Xoá', style: 'destructive', onPress: async () => {
        try {
          await adminFeedbackApi.delete(fbId);
          loadFeedbacks();
        } catch {
          Alert.alert('Lỗi', 'Xoá thất bại');
        }
      }},
    ]);
  };

  if (loading) return <LoadingOverlay />;
  if (!tour) return null;

  const statusColor = (s: string) => {
    if (s === 'ACTIVE') return COLORS.success;
    if (s === 'HIDDEN') return COLORS.warning;
    return COLORS.danger;
  };

  const avgRating = feedbacks.length > 0
    ? (feedbacks.reduce((s, f) => s + (f.rating || 0), 0) / feedbacks.length).toFixed(1)
    : null;

  return (
    <ScreenWrapper>
      {/* Images */}
      {tour.images?.length > 0 && (
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={styles.slider}>
          {tour.images.map((uri: string, i: number) => <Image key={i} source={{uri}} style={styles.img} />)}
        </ScrollView>
      )}

      {/* Tour Info */}
      <Text style={styles.name}>{tour.name}</Text>

      <View style={styles.infoChips}>
        {tour.categoryName ? <View style={styles.chip}><Text style={styles.chipText}>🏷️ {tour.categoryName}</Text></View> : null}
        {tour.departurePlace ? <View style={styles.chip}><Text style={styles.chipText}>📍 {tour.departurePlace}</Text></View> : null}
        {tour.durationDays ? <View style={styles.chip}><Text style={styles.chipText}>📅 {tour.durationDays} ngày</Text></View> : null}
      </View>

      <View style={styles.priceRow}>
        <View style={styles.priceTag}>
          <Text style={styles.priceLabel}>Người lớn</Text>
          <Text style={styles.priceValue}>{formatVND(tour.priceAdult)}</Text>
        </View>
        {tour.priceChild ? (
          <View style={styles.priceTag}>
            <Text style={styles.priceLabel}>Trẻ em</Text>
            <Text style={styles.priceValue}>{formatVND(tour.priceChild)}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>Trạng thái:</Text>
        <View style={[styles.statusBadge, {backgroundColor: statusColor(tour.status)}]}>
          <Text style={styles.statusBadgeText}>{tour.status}</Text>
        </View>
      </View>

      {tour.providerName ? <Text style={styles.provider}>🏢 {tour.providerName}</Text> : null}
      {tour.description ? <Text style={styles.desc}>{tour.description}</Text> : null}

      {/* Change Status */}
      <Button title="Đổi trạng thái" onPress={() => setShowStatus(!showStatus)} variant="secondary" />
      {showStatus && (
        <View style={styles.statusPicker}>
          {STATUSES.map(s => (
            <TouchableOpacity key={s} style={[styles.statusBtn, selectedStatus === s && styles.statusBtnActive]} onPress={() => setSelectedStatus(s)}>
              <Text style={[styles.statusBtnText, selectedStatus === s && styles.statusBtnTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
          <Button title="Áp dụng" onPress={applyStatus} />
        </View>
      )}

      {/* Feedbacks Section */}
      <View style={styles.fbSection}>
        <View style={styles.fbHeader}>
          <Text style={styles.sectionTitle}>Đánh giá ({feedbacks.length})</Text>
          {avgRating && (
            <View style={styles.avgBadge}>
              <Text style={styles.avgText}>⭐ {avgRating}/5</Text>
            </View>
          )}
        </View>

        {feedbacks.length > 0 ? (
          feedbacks.map((fb, i) => (
            <View key={i} style={styles.fbItem}>
              <View style={styles.fbTop}>
                <Text style={styles.fbName}>{fb.customerName || 'Ẩn danh'}</Text>
                <View style={styles.fbRating}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Text key={s} style={[styles.fbStar, s <= fb.rating && styles.fbStarActive]}>★</Text>
                  ))}
                </View>
              </View>
              <Text style={styles.fbTime}>{formatDateTime(fb.createdAt || '')}</Text>
              {fb.comment ? <Text style={styles.fbComment}>{fb.comment}</Text> : null}
              <TouchableOpacity style={styles.fbDeleteBtn} onPress={() => deleteFeedback(fb.feedbackId)}>
                <Text style={styles.fbDeleteText}>🗑️ Xoá</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyFb}>
            <Text style={styles.emptyFbIcon}>💬</Text>
            <Text style={styles.emptyFbText}>Không có đánh giá nào</Text>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  slider: {height: responsive(200), borderRadius: SIZES.radius, overflow: 'hidden', marginBottom: 12},
  img: {width: width - 32, height: responsive(200), resizeMode: 'cover'},
  name: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 8},
  infoChips: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10},
  chip: {backgroundColor: COLORS.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6},
  chipText: {fontSize: responsive(12), color: COLORS.text},
  priceRow: {flexDirection: 'row', gap: 10, marginBottom: 10},
  priceTag: {flex: 1, backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: responsive(10), alignItems: 'center'},
  priceLabel: {fontSize: responsive(11), color: COLORS.textLight, marginBottom: 2},
  priceValue: {fontSize: responsive(15), fontWeight: '800', color: COLORS.primary},
  statusRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 8},
  statusLabel: {fontSize: SIZES.body, color: COLORS.textLight, marginRight: 8},
  statusBadge: {borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4},
  statusBadgeText: {fontSize: responsive(12), color: COLORS.white, fontWeight: '700'},
  provider: {fontSize: SIZES.body, color: COLORS.textLight, marginBottom: 6},
  desc: {fontSize: SIZES.body, color: COLORS.text, lineHeight: 22, marginBottom: 12},
  statusPicker: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 12, marginTop: 8, marginBottom: 4},
  statusBtn: {paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, backgroundColor: COLORS.inputBg, marginBottom: 6},
  statusBtnActive: {backgroundColor: COLORS.primary},
  statusBtnText: {color: COLORS.text, textAlign: 'center'},
  statusBtnTextActive: {color: COLORS.white, fontWeight: '700'},
  fbSection: {marginTop: 12, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 14},
  fbHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10},
  sectionTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text},
  avgBadge: {backgroundColor: COLORS.card, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4},
  avgText: {fontSize: responsive(13), fontWeight: '700', color: COLORS.primary},
  fbItem: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 12, marginBottom: 8},
  fbTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2},
  fbName: {fontSize: responsive(13), fontWeight: '600', color: COLORS.text, flex: 1},
  fbRating: {flexDirection: 'row'},
  fbStar: {fontSize: responsive(12), color: COLORS.border},
  fbStarActive: {color: COLORS.star},
  fbTime: {fontSize: responsive(11), color: COLORS.textLight, marginBottom: 4},
  fbComment: {fontSize: SIZES.body, color: COLORS.text, lineHeight: 20, marginBottom: 6},
  fbDeleteBtn: {alignSelf: 'flex-end'},
  fbDeleteText: {fontSize: responsive(12), color: COLORS.danger},
  emptyFb: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 24, alignItems: 'center'},
  emptyFbIcon: {fontSize: responsive(32), marginBottom: 8},
  emptyFbText: {fontSize: SIZES.body, color: COLORS.textLight, fontStyle: 'italic'},
});

export default AdminTourDetailScreen;
