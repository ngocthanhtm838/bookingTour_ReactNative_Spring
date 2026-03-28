import React, {useState, useEffect} from 'react';
import {View, Text, FlatList, Image, StyleSheet, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminCategoryApi} from '../../../api/services';

const CategoriesScreen = ({navigation}: any) => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => load());
    return unsub;
  }, [navigation]);

  const load = async () => {
    try {
      const res = await adminCategoryApi.list(0, 20);
      setItems(res.data?.data?.content || []);
    } catch {}
  };

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Danh mục</Text>
        <Button title="+ Thêm" onPress={() => navigation.navigate('AdminCreateCategory')} style={styles.addBtn} />
      </View>
      <FlatList
        data={items}
        keyExtractor={i => i.categoryId}
        ListEmptyComponent={<EmptyState />}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AdminEditCategory', {categoryId: item.categoryId})}>
            {item.iconUrl && <Image source={{uri: item.iconUrl}} style={styles.icon} />}
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text},
  addBtn: {paddingVertical: 8, paddingHorizontal: 14},
  card: {flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14, marginBottom: 8},
  icon: {width: responsive(40), height: responsive(40), borderRadius: 8, marginRight: 12},
  name: {fontSize: responsive(15), fontWeight: '600', color: COLORS.text},
});

export default CategoriesScreen;
