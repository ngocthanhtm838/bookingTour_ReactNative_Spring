import React, {useState, useEffect, useCallback} from 'react';
import {FlatList, StyleSheet, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import TourCard from '../../../components/TourCard';
import EmptyState from '../../../components/EmptyState';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {responsive} from '../../../theme';
import {favoriteApi} from '../../../api/services';
import {TourItem} from '../../../types';

const FavoritesScreen = ({navigation}: any) => {
  const [items, setItems] = useState<TourItem[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await favoriteApi.list(0, 20);
      const content = res.data?.data?.content || [];
      setItems(
        content.map((fav: any) => {
          const t = fav.tour || {};
          return {
            tourId: t.tourId || '',
            name: t.name || '',
            description: t.description,
            priceAdult: t.priceAdult ?? 0,
            durationDays: t.durationDays,
            departurePlace: t.departurePlace,
            thumbnail: t.images?.[0] || undefined,
            isFavorite: true,
          };
        }),
      );
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const removeFav = (item: TourItem) => {
    Alert.alert('Xác nhận', 'Loại tour này khỏi danh sách yêu thích?', [
      {text: 'Hủy'},
      {text: 'OK', onPress: async () => {
        try {
          await favoriteApi.remove(item.tourId);
          load();
        } catch {}
      }},
    ]);
  };

  if (loading && items.length === 0) return <LoadingOverlay />;

  return (
    <ScreenWrapper scroll={false}>
      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={i => i.tourId}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="Chưa có tour yêu thích" />}
        renderItem={({item}) => (
          <TourCard
            item={item}
            onPress={() => navigation.navigate('TourDetail', {tourId: item.tourId})}
            onFavoriteToggle={() => removeFav(item)}
            removalMode
          />
        )}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  gridRow: {justifyContent: 'space-between'},
  list: {paddingBottom: 100, paddingHorizontal: 0},
});

export default FavoritesScreen;
