import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity, Image, ScrollView} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {categoryApi, providerTourApi} from '../../../api/services';
import {Category} from '../../../types';
import {launchImageLibrary} from 'react-native-image-picker';

const STATUS_LIST = ['ACTIVE', 'HIDDEN', 'SUSPENDED', 'REMOVED'];

const EditTourScreen = ({navigation, route}: any) => {
  const tourId = route.params?.tourId;
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [showCats, setShowCats] = useState(false);
  const [status, setStatus] = useState('ACTIVE');
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [priceAdult, setPriceAdult] = useState('');
  const [priceChild, setPriceChild] = useState('');
  const [duration, setDuration] = useState('');
  const [departure, setDeparture] = useState('');
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    categoryApi.list().then(res => {
      const cats = res.data?.data || [];
      setCategories(cats);
      loadDetail(cats);
    }).catch(() => loadDetail([]));
  }, []);

  const loadDetail = async (cats: Category[]) => {
    try {
      const res = await providerTourApi.detail(tourId);
      const d = res.data?.data;
      if (d) {
        setName(d.name || '');
        setDesc(d.description || '');
        setPriceAdult(String(d.priceAdult || ''));
        setPriceChild(d.priceChild ? String(d.priceChild) : '');
        setDuration(String(d.durationDays || ''));
        setDeparture(d.departurePlace || '');
        setStatus(d.status || 'ACTIVE');
        setExistingImages(d.images || []);
        if (d.categoryName) {
          setCategoryName(d.categoryName);
          const cat = cats.find(c => c.name === d.categoryName);
          if (cat) setCategoryId(cat.categoryId);
        }
      }
    } catch {}
  };

  const pickImage = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) setNewImages([...newImages, res.assets[0]]);
    });
  };

  const submit = async () => {
    const tourJson: any = {categoryId, name, description: desc, priceAdult: parseInt(priceAdult), durationDays: parseInt(duration) || 0, departurePlace: departure, status};
    if (priceChild) tourJson.priceChild = parseInt(priceChild);

    const formData = new FormData();
    formData.append('tour', JSON.stringify(tourJson));
    newImages.forEach((img, i) => {
      formData.append('images', {uri: img.uri, type: img.type || 'image/jpeg', name: img.fileName || `image_${i}.jpg`} as any);
    });

    setLoading(true);
    try {
      await providerTourApi.update(tourId, formData);
      Alert.alert('Thành công', 'Đã lưu thay đổi');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Lưu thay đổi thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Chỉnh sửa Tour</Text>
      <Input label="Tên tour" value={name} onChangeText={setName} />
      <Input label="Mô tả" value={desc} onChangeText={setDesc} multiline numberOfLines={4} />
      <Input label="Giá người lớn" value={priceAdult} onChangeText={setPriceAdult} keyboardType="numeric" />
      <Input label="Giá trẻ em" value={priceChild} onChangeText={setPriceChild} keyboardType="numeric" />
      <Input label="Số ngày" value={duration} onChangeText={setDuration} keyboardType="numeric" />
      <Input label="Nơi khởi hành" value={departure} onChangeText={setDeparture} />

      <Text style={styles.label}>Danh mục</Text>
      <TouchableOpacity style={styles.dropdown} onPress={() => setShowCats(!showCats)}>
        <Text style={styles.dropdownText}>{categoryName || 'Chọn danh mục'}</Text>
      </TouchableOpacity>
      {showCats && categories.map(c => (
        <TouchableOpacity key={c.categoryId} style={styles.dropItem} onPress={() => { setCategoryId(c.categoryId); setCategoryName(c.name); setShowCats(false); }}>
          <Text>{c.name}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Trạng thái</Text>
      <View style={styles.statusRow}>
        {STATUS_LIST.map(s => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => setStatus(s)}>
            <Text style={[styles.chipText, status === s && styles.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Ảnh hiện tại</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.existingRow}>
        {existingImages.map((uri, i) => <Image key={i} source={{uri}} style={styles.existImg} />)}
      </ScrollView>

      <Text style={styles.label}>Ảnh mới</Text>
      <View style={styles.imagesRow}>
        {newImages.map((img, i) => (
          <View key={i} style={styles.imgWrap}>
            <Image source={{uri: img.uri}} style={styles.imgThumb} />
            <TouchableOpacity style={styles.removeImg} onPress={() => setNewImages(newImages.filter((_, j) => j !== i))}>
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addImg} onPress={pickImage}>
          <Text style={styles.addImgText}>+ Thêm</Text>
        </TouchableOpacity>
      </View>

      <Button title="Lưu thay đổi" onPress={submit} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  label: {fontSize: SIZES.body, color: COLORS.primary, marginBottom: 6, fontWeight: '600'},
  dropdown: {backgroundColor: COLORS.inputBg, borderRadius: SIZES.radius, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 8},
  dropdownText: {color: COLORS.text},
  dropItem: {paddingVertical: 10, paddingHorizontal: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  statusRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16},
  chip: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  chipActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  chipText: {fontSize: responsive(12), color: COLORS.text},
  chipTextActive: {color: COLORS.white},
  existingRow: {marginBottom: 12},
  existImg: {width: responsive(80), height: responsive(60), borderRadius: 8, marginRight: 8},
  imagesRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16},
  imgWrap: {position: 'relative'},
  imgThumb: {width: responsive(70), height: responsive(70), borderRadius: 8},
  removeImg: {position: 'absolute', top: -4, right: -4, backgroundColor: COLORS.danger, borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center'},
  removeText: {color: COLORS.white, fontSize: 12, fontWeight: '700'},
  addImg: {width: responsive(70), height: responsive(70), borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center'},
  addImgText: {fontSize: responsive(10), color: COLORS.textLight},
});

export default EditTourScreen;
