import React, {useState, useEffect, useCallback} from 'react';
import {View, FlatList, StyleSheet, Dimensions} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import TourCard from '../../../components/TourCard';
import LoadingOverlay from '../../../components/LoadingOverlay';
import EmptyState from '../../../components/EmptyState';
import {COLORS, responsive} from '../../../theme';
import {tourApi, favoriteApi} from '../../../api/services';
import {TourItem} from '../../../types';

const NUM_COLS = 2;

const ToursScreen = ({navigation, route}: any) => {
  const [keyword, setKeyword] = useState(route.params?.keyword || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [tours, setTours] = useState<TourItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await tourApi.list({
        keyword: keyword || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        page: 0,
        size: 12,
        sortBy: 'createdAt',
        direction: 'desc',
      });
      const content = res.data?.data?.content || [];
      setTours(
        content.map((o: any) => ({
          tourId: o.tourId,
          name: o.name,
          description: o.description,
          priceAdult: o.priceAdult ?? 0,
          durationDays: o.durationDays,
          departurePlace: o.departurePlace,
          thumbnail: o.images?.[0] || undefined,
          isFavorite: !!(o.isFavorites || o.isFavorite || o.favorites),
        })),
      );
    } catch {}
    setLoading(false);
  }, [keyword, minPrice, maxPrice]);

  useEffect(() => {
    fetch();
  }, []);

  const toggleFav = async (item: TourItem, toFav: boolean) => {
    try {
      if (toFav) await favoriteApi.add(item.tourId);
      else await favoriteApi.remove(item.tourId);
      setTours(prev =>
        prev.map(t => (t.tourId === item.tourId ? {...t, isFavorite: toFav} : t)),
      );
    } catch {}
  };

  if (loading && tours.length === 0) return <LoadingOverlay />;

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.filters}>
        <Input placeholder="Từ khóa" value={keyword} onChangeText={setKeyword} style={styles.filterInput} />
        <View style={styles.row}>
          <View style={styles.half}>
            <Input placeholder="Giá min" value={minPrice} onChangeText={setMinPrice} keyboardType="numeric" />
          </View>
          <View style={styles.half}>
            <Input placeholder="Giá max" value={maxPrice} onChangeText={setMaxPrice} keyboardType="numeric" />
          </View>
        </View>
        <Button title="Lọc" onPress={fetch} variant="secondary" />
      </View>
      <FlatList
        data={tours}
        numColumns={NUM_COLS}
        keyExtractor={i => i.tourId}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="Không tìm thấy tour" />}
        renderItem={({item}) => (
          <TourCard
            item={item}
            onPress={() => navigation.navigate('TourDetail', {tourId: item.tourId})}
            onFavoriteToggle={toFav => toggleFav(item, toFav)}
          />
        )}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  filters: {marginBottom: responsive(8)},
  filterInput: {marginBottom: 0},
  row: {flexDirection: 'row', gap: 8},
  half: {flex: 1},
  gridRow: {justifyContent: 'space-between'},
  list: {paddingBottom: 100},
});

export default ToursScreen;
