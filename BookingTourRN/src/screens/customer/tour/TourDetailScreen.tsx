import React, {useState, useEffect, useRef} from 'react';
import {View, Text, Image, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND, formatDateTime} from '../../../utils/format';
import {tourApi, favoriteApi} from '../../../api/services';
import {FeedbackItem} from '../../../types';

const {width} = Dimensions.get('window');

const TourDetailScreen = ({navigation, route}: any) => {
  const tourId = route.params?.tourId;
  const [tour, setTour] = useState<any>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [imgIndex, setImgIndex] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const [sendingFb, setSendingFb] = useState(false);
  const sliderRef = useRef<ScrollView>(null);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    loadDetail();
    loadFeedbacks();
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (images.length > 1) {
      timerRef.current = setInterval(() => {
        setImgIndex(prev => {
          const next = (prev + 1) % images.length;
          sliderRef.current?.scrollTo({x: next * (width - 32), animated: true});
          return next;
        });
      }, 3000);
    }
    return () => clearInterval(timerRef.current);
  }, [images]);

  const loadDetail = async () => {
    try {
      const res = await tourApi.detail(tourId);
      const d = res.data?.data;
      setTour(d);
      setImages(d?.images || []);
      setIsFav(!!(d?.isFavorites || d?.isFavorite || d?.favorites));
    } catch {}
    setLoading(false);
  };

  const loadFeedbacks = async () => {
    try {
      const res = await tourApi.feedbacks(tourId, 0, 50);
      const content = res.data?.data?.content || [];
      setFeedbacks(content);
    } catch {}
  };

  const sendFeedback = async () => {
    if (rating <= 0) {
      Alert.alert('Thông báo', 'Chọn số sao đánh giá');
      return;
    }
    setSendingFb(true);
    try {
      await tourApi.createFeedback(tourId, {rating, comment: comment.trim() || undefined});
      Alert.alert('Thành công', 'Đã gửi đánh giá');
      setComment('');
      setRating(0);
      loadFeedbacks();
    } catch (e: any) {
      const msg = e?.response?.data?.message || 'Gửi đánh giá thất bại';
      Alert.alert('Lỗi', msg);
    }
    setSendingFb(false);
  };

  const toggleFav = async () => {
    try {
      if (isFav) {
        await favoriteApi.remove(tourId);
      } else {
        await favoriteApi.add(tourId);
      }
      setIsFav(!isFav);
    } catch {}
  };

  if (loading) return <LoadingOverlay />;
  if (!tour) return null;

  const avgRating = feedbacks.length > 0
    ? (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1)
    : null;

  return (
    <ScreenWrapper>
      {/* Image Slider */}
      {images.length > 0 && (
        <ScrollView
          ref={sliderRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.slider}
          onMomentumScrollEnd={e => setImgIndex(Math.round(e.nativeEvent.contentOffset.x / (width - 32)))}>
          {images.map((uri, i) => (
            <Image key={i} source={{uri}} style={styles.sliderImg} />
          ))}
        </ScrollView>
      )}
      {images.length > 1 && (
        <View style={styles.dots}>
          {images.map((_, i) => (
            <View key={i} style={[styles.dot, i === imgIndex && styles.dotActive]} />
          ))}
        </View>
      )}

      {/* Tour Info */}
      <View style={styles.titleRow}>
        <Text style={styles.name} numberOfLines={2}>{tour.name}</Text>
        <TouchableOpacity onPress={toggleFav} style={styles.favBtn}>
          <Text style={styles.favIcon}>{isFav ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.priceRow}>
        <View style={styles.priceTag}>
          <Text style={styles.priceLabel}>Người lớn</Text>
          <Text style={styles.priceValue}>{formatVND(tour.priceAdult)}</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceLabel}>Trẻ em</Text>
          <Text style={styles.priceValue}>{formatVND(tour.priceChild || 0)}</Text>
        </View>
      </View>

      <View style={styles.infoChips}>
        {tour.durationDays ? (
          <View style={styles.chip}><Text style={styles.chipText}>📅 {tour.durationDays} ngày</Text></View>
        ) : null}
        {tour.departurePlace ? (
          <View style={styles.chip}><Text style={styles.chipText}>📍 {tour.departurePlace}</Text></View>
        ) : null}
        {tour.categoryName ? (
          <View style={styles.chip}><Text style={styles.chipText}>🏷️ {tour.categoryName}</Text></View>
        ) : null}
      </View>

      {tour.providerName ? (
        <Text style={styles.provider}>🏢 {tour.providerName}</Text>
      ) : null}

      {tour.description ? (
        <Text style={styles.desc}>{tour.description}</Text>
      ) : null}

      <Button title="Đặt lịch ngay" onPress={() => navigation.navigate('Booking', {tourId})} />

      {/* Feedbacks Section */}
      <View style={styles.fbSection}>
        <View style={styles.fbHeader}>
          <Text style={styles.sectionTitle}>
            Đánh giá ({feedbacks.length})
          </Text>
          {avgRating && (
            <View style={styles.avgBadge}>
              <Text style={styles.avgText}>⭐ {avgRating}/5</Text>
            </View>
          )}
        </View>

        {/* Write feedback form */}
        <View style={styles.writeBox}>
          <Text style={styles.writeLabel}>Viết đánh giá của bạn</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map(s => (
              <TouchableOpacity key={s} onPress={() => setRating(s)} activeOpacity={0.7}>
                <Text style={[styles.starIcon, s <= rating && styles.starActive]}>★</Text>
              </TouchableOpacity>
            ))}
            {rating > 0 && (
              <Text style={styles.ratingLabel}>{rating}/5</Text>
            )}
          </View>
          <Input
            placeholder="Chia sẻ cảm nhận của bạn..."
            value={comment}
            onChangeText={setComment}
            multiline
            numberOfLines={2}
          />
          <Button
            title="Gửi đánh giá"
            onPress={sendFeedback}
            variant="secondary"
            loading={sendingFb}
            disabled={rating <= 0}
          />
        </View>

        {/* Feedbacks list */}
        {feedbacks.length > 0 ? (
          feedbacks.map((fb, i) => (
            <View key={i} style={styles.fbItem}>
              <View style={styles.fbTop}>
                <Text style={styles.fbName}>{fb.customerName || fb.userName || 'Ẩn danh'}</Text>
                <View style={styles.fbRating}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Text key={s} style={[styles.fbStar, s <= fb.rating && styles.fbStarActive]}>★</Text>
                  ))}
                </View>
              </View>
              <Text style={styles.fbTime}>{formatDateTime(fb.createdAt || '')}</Text>
              {fb.comment ? <Text style={styles.fbComment}>{fb.comment}</Text> : null}
            </View>
          ))
        ) : (
          <View style={styles.emptyFb}>
            <Text style={styles.emptyFbText}>Chưa có đánh giá nào. Hãy là người đầu tiên!</Text>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  slider: {height: responsive(220), borderRadius: SIZES.radius, overflow: 'hidden', marginBottom: 8},
  sliderImg: {width: width - 32, height: responsive(220), resizeMode: 'cover'},
  dots: {flexDirection: 'row', justifyContent: 'center', marginBottom: 12},
  dot: {width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border, marginHorizontal: 3},
  dotActive: {backgroundColor: COLORS.primary},
  titleRow: {flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8},
  name: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, flex: 1, marginRight: 8},
  favBtn: {padding: 4, marginTop: 2},
  favIcon: {fontSize: responsive(24)},
  priceRow: {flexDirection: 'row', gap: 10, marginBottom: 10},
  priceTag: {flex: 1, backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: responsive(10), alignItems: 'center'},
  priceLabel: {fontSize: responsive(11), color: COLORS.textLight, marginBottom: 2},
  priceValue: {fontSize: responsive(15), fontWeight: '800', color: COLORS.primary},
  infoChips: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8},
  chip: {backgroundColor: COLORS.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6},
  chipText: {fontSize: responsive(12), color: COLORS.text},
  provider: {fontSize: SIZES.body, color: COLORS.textLight, marginBottom: 8},
  desc: {fontSize: SIZES.body, color: COLORS.text, lineHeight: 22, marginBottom: 12},
  fbSection: {marginTop: 12, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 14},
  fbHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10},
  sectionTitle: {fontSize: SIZES.h3, fontWeight: '700', color: COLORS.text},
  avgBadge: {backgroundColor: COLORS.card, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4},
  avgText: {fontSize: responsive(13), fontWeight: '700', color: COLORS.primary},
  writeBox: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14, marginBottom: 12},
  writeLabel: {fontSize: responsive(13), fontWeight: '600', color: COLORS.text, marginBottom: 8},
  starsRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 8},
  starIcon: {fontSize: responsive(28), color: COLORS.border, marginRight: 2},
  starActive: {color: COLORS.star},
  ratingLabel: {fontSize: responsive(13), color: COLORS.primary, fontWeight: '700', marginLeft: 8},
  fbItem: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 12, marginBottom: 8},
  fbTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2},
  fbName: {fontSize: responsive(13), fontWeight: '600', color: COLORS.text, flex: 1},
  fbRating: {flexDirection: 'row'},
  fbStar: {fontSize: responsive(12), color: COLORS.border},
  fbStarActive: {color: COLORS.star},
  fbTime: {fontSize: responsive(11), color: COLORS.textLight, marginBottom: 4},
  fbComment: {fontSize: SIZES.body, color: COLORS.text, lineHeight: 20},
  emptyFb: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 20, alignItems: 'center'},
  emptyFbText: {fontSize: SIZES.body, color: COLORS.textLight, fontStyle: 'italic'},
});

export default TourDetailScreen;
