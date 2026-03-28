import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, Image, StyleSheet, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {formatVND} from '../../../utils/format';
import {providerTourApi} from '../../../api/services';

const STATUS_LIST = ['Tất cả', 'ACTIVE', 'HIDDEN', 'SUSPENDED', 'REMOVED'];

const ProviderToursScreen = ({navigation}: any) => {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('Tất cả');
  const [tours, setTours] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await providerTourApi.list({
        keyword: keyword || undefined,
        status: status === 'Tất cả' ? undefined : status,
        page: 0, size: 20, sortBy: 'createdAt', direction: 'desc',
      });
      setTours(res.data?.data?.content || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => load());
    return unsubscribe;
  }, [navigation]);

  const statusColor = (s: string) => {
    if (s === 'ACTIVE') return COLORS.success;
    if (s === 'HIDDEN') return COLORS.warning;
    return COLORS.danger;
  };

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Tour của tôi</Text>
        <Button title="+ Tạo tour" onPress={() => navigation.navigate('ProviderCreateTour')} style={styles.createBtn} />
      </View>
      <Input placeholder="Tìm kiếm..." value={keyword} onChangeText={setKeyword} />
      <View style={styles.statusRow}>
        {STATUS_LIST.map(s => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => { setStatus(s); }}>
            <Text style={[styles.chipText, status === s && styles.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Button title="Lọc" onPress={load} variant="secondary" />

      {loading ? <LoadingOverlay /> : (
        <FlatList
          data={tours}
          keyExtractor={i => i.tourId}
          ListEmptyComponent={<EmptyState />}
          contentContainerStyle={{paddingBottom: 100}}
          renderItem={({item}) => (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProviderTourDetail', {tourId: item.tourId})}>
              {item.images?.[0] && <Image source={{uri: item.images[0]}} style={styles.img} />}
              <View style={styles.cardInfo}>
                <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.cardCat}>{item.categoryName}</Text>
                <Text style={styles.cardPrice}>{formatVND(item.priceAdult)}</Text>
                <Text style={[styles.badge, {backgroundColor: statusColor(item.status)}]}>{item.status}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8},
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text},
  createBtn: {paddingVertical: 8, paddingHorizontal: 14},
  statusRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8},
  chip: {paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  chipActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  chipText: {fontSize: responsive(11), color: COLORS.text},
  chipTextActive: {color: COLORS.white},
  card: {flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: SIZES.radius, marginBottom: 10, overflow: 'hidden'},
  img: {width: responsive(90), height: responsive(90), resizeMode: 'cover'},
  cardInfo: {flex: 1, padding: 10, justifyContent: 'center'},
  cardName: {fontSize: responsive(14), fontWeight: '700', color: COLORS.text},
  cardCat: {fontSize: responsive(12), color: COLORS.textLight, marginTop: 2},
  cardPrice: {fontSize: responsive(13), fontWeight: '700', color: COLORS.primary, marginTop: 4},
  badge: {alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, color: COLORS.white, fontSize: responsive(10), fontWeight: '700', marginTop: 4, overflow: 'hidden'},
});

export default ProviderToursScreen;
