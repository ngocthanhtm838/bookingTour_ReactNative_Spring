import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import TourCard from '../../../components/TourCard';
import LoadingOverlay from '../../../components/LoadingOverlay';
import Input from '../../../components/Input';
import {COLORS, SIZES, responsive} from '../../../theme';
import {userApi, tourApi, bookingApi, favoriteApi} from '../../../api/services';
import {TourItem, BookingRecord} from '../../../types';
import {formatVND, formatDate} from '../../../utils/format';

const QUICK_ACTIONS = [
  {tab: 'Tour', screen: 'ToursMain', icon: '🗺️', label: 'Tour'},
  {tab: 'Yêu thích', screen: 'FavoritesMain', icon: '❤️', label: 'Yêu thích'},
  {tab: 'Lịch sử', screen: 'HistoryMain', icon: '📋', label: 'Lịch sử'},
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [username, setUsername] = useState('');
  const [keyword, setKeyword] = useState('');
  const [upcomingBookings, setUpcomingBookings] = useState<BookingRecord[]>([]);
  const [suggestedTours, setSuggestedTours] = useState<TourItem[]>([]);

  const fetchData = useCallback(async () => {
    try {
      const [meRes, bookingRes, tourRes] = await Promise.all([
        userApi.me(),
        bookingApi.myBookings({status: 'CONFIRMED', page: 0, size: 5}),
        tourApi.list({page: 0, size: 6, sortBy: 'createdAt', direction: 'desc'}),
      ]);
      setUsername(meRes.data?.data?.username || '');
      const bookings = meRes.data && bookingRes.data?.data?.content
        ? bookingRes.data.data.content.map((b: any) => ({
            bookingId: b.bookingId,
            tourName: b.tourName,
            departureDate: b.departureDate,
            totalAmount: b.totalAmount,
            status: b.status,
          }))
        : [];
      setUpcomingBookings(bookings);
      const tours = tourRes.data?.data?.content
        ? tourRes.data.data.content.map((t: any) => ({
            tourId: t.tourId,
            name: t.name,
            description: t.description,
            priceAdult: t.priceAdult,
            durationDays: t.durationDays,
            departurePlace: t.departurePlace,
            thumbnail: t.images?.[0] || t.thumbnail,
            isFavorite: !!(t.isFavorites || t.isFavorite || t.favorites),
          }))
        : [];
      setSuggestedTours(tours);
    } catch (_e) {
      // silent
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const navigateToTab = (tab: string, screen?: string, params?: any) => {
    const parent = navigation.getParent?.();
    const payload = screen ? {screen, params} : undefined;
    if (parent?.navigate) parent.navigate(tab, payload);
    else navigation.navigate(tab, payload);
  };

  const handleSearch = () => {
    if (keyword.trim()) {
      navigateToTab('Tour', 'ToursMain', {keyword: keyword.trim()});
    }
  };

  const toggleFavorite = async (tour: TourItem, toFav: boolean) => {
    try {
      if (toFav) {
        await favoriteApi.add(tour.tourId);
      } else {
        await favoriteApi.remove(tour.tourId);
      }
      setSuggestedTours(prev =>
        prev.map(t =>
          t.tourId === tour.tourId ? {...t, isFavorite: toFav} : t,
        ),
      );
    } catch (_e) {}
  };

  if (loading) {
    return <LoadingOverlay />;
  }

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }>
        {/* Greeting */}
        <Text style={styles.greeting}>Xin chào, {username} 👋</Text>

        {/* Search */}
        <View style={styles.searchRow}>
          <View style={styles.searchInput}>
            <Input
              placeholder="Tìm kiếm tour..."
              value={keyword}
              onChangeText={setKeyword}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
          </View>
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickRow}>
          {QUICK_ACTIONS.map(action => (
            <TouchableOpacity
              key={action.tab}
              style={styles.quickCard}
              onPress={() => navigateToTab(action.tab, action.screen)}>
              <Text style={styles.quickIcon}>{action.icon}</Text>
              <Text style={styles.quickLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Upcoming Bookings */}
        {upcomingBookings.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Chuyến sắp khởi hành</Text>
            <FlatList
              data={upcomingBookings}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.bookingId}
              renderItem={({item}) => (
                <View style={styles.bookingCard}>
                  <Text style={styles.bookingTour} numberOfLines={2}>
                    {item.tourName}
                  </Text>
                  <Text style={styles.bookingDate}>
                    📅 {formatDate(item.departureDate)}
                  </Text>
                  <Text style={styles.bookingAmount}>
                    {formatVND(item.totalAmount)}
                  </Text>
                </View>
              )}
            />
          </>
        )}

        {/* Suggested Tours */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Gợi ý cho bạn</Text>
          <TouchableOpacity onPress={() => navigateToTab('Tour', 'ToursMain')}>
            <Text style={styles.viewAll}>Xem tất cả</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tourGrid}>
          {suggestedTours.map(tour => (
            <TourCard
              key={tour.tourId}
              item={tour}
              onPress={() =>
                navigation.navigate('TourDetail', {tourId: tour.tourId})
              }
              onFavoriteToggle={toFav => toggleFavorite(tour, toFav)}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  greeting: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: responsive(16),
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: responsive(8),
  },
  searchInput: {flex: 1, marginRight: responsive(8)},
  searchBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    padding: responsive(14),
    marginTop: responsive(0),
  },
  searchBtnText: {fontSize: responsive(18)},
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsive(20),
  },
  quickCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingVertical: responsive(16),
    alignItems: 'center',
    marginHorizontal: responsive(4),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  quickIcon: {fontSize: responsive(28), marginBottom: responsive(6)},
  quickLabel: {fontSize: SIZES.small, fontWeight: '600', color: COLORS.text},
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive(12),
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: responsive(12),
  },
  viewAll: {
    fontSize: SIZES.body,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: responsive(12),
  },
  bookingCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: responsive(14),
    marginRight: responsive(12),
    width: responsive(200),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  bookingTour: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: responsive(6),
  },
  bookingDate: {
    fontSize: SIZES.small,
    color: COLORS.textLight,
    marginBottom: responsive(4),
  },
  bookingAmount: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.primary,
  },
  tourGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default HomeScreen;
