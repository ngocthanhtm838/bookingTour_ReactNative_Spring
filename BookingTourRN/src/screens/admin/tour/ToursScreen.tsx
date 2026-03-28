import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, Image, StyleSheet, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import EmptyState from '../../../components/EmptyState';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminTourApi} from '../../../api/services';

const AdminToursScreen = ({navigation}: any) => {
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => load());
    return unsub;
  }, [navigation]);

  const load = async () => {
    try {
      const res = await adminTourApi.list({page: 0});
      setTours(res.data?.data?.content || []);
    } catch {}
  };

  return (
    <ScreenWrapper scroll={false}>
      <Text style={styles.title}>Tours (Admin)</Text>
      <FlatList
        data={tours}
        keyExtractor={i => i.tourId}
        ListEmptyComponent={<EmptyState />}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AdminTourDetail', {tourId: item.tourId})}>
            {item.images?.[0] && <Image source={{uri: item.images[0]}} style={styles.img} />}
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 12},
  card: {flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: SIZES.radius, marginBottom: 8, overflow: 'hidden'},
  img: {width: responsive(80), height: responsive(80), resizeMode: 'cover'},
  info: {flex: 1, padding: 12, justifyContent: 'center'},
  name: {fontSize: responsive(14), fontWeight: '700', color: COLORS.text},
  status: {fontSize: responsive(12), color: COLORS.accent, marginTop: 4},
});

export default AdminToursScreen;
