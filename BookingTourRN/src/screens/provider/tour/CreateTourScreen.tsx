import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity, Image} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {categoryApi, providerTourApi} from '../../../api/services';
import {Category} from '../../../types';
import {launchImageLibrary} from 'react-native-image-picker';

const STATUS_LIST = ['ACTIVE', 'HIDDEN', 'SUSPENDED', 'REMOVED'];

const CreateTourScreen = ({navigation}: any) => {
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
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    categoryApi.list().then(res => setCategories(res.data?.data || [])).catch(() => {});
  }, []);

  const pickImage = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) setImages([...images, res.assets[0]]);
    });
  };

  const submit = async () => {
    if (!name || !priceAdult) { Alert.alert('Thông báo', 'Nhập tên và giá'); return; }
    const tourJson: any = {categoryId, name, description: desc, priceAdult: parseInt(priceAdult), durationDays: parseInt(duration) || 0, departurePlace: departure, status};
    if (priceChild) tourJson.priceChild = parseInt(priceChild);

    const formData = new FormData();
    formData.append('tour', JSON.stringify(tourJson));
    images.forEach((img, i) => {
      formData.append('images', {uri: img.uri, type: img.type || 'image/jpeg', name: img.fileName || `image_${i}.jpg`} as any);
    });

    setLoading(true);
    try {
      await providerTourApi.create(formData);
      Alert.alert('Thành công', 'Đã tạo tour');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Tạo tour thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Tạo Tour Mới</Text>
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
          <Text style={styles.dropItemText}>{c.name}</Text>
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

      <Text style={styles.label}>Ảnh tour</Text>
      <View style={styles.imagesRow}>
        {images.map((img, i) => (
          <View key={i} style={styles.imgWrap}>
            <Image source={{uri: img.uri}} style={styles.imgThumb} />
            <TouchableOpacity style={styles.removeImg} onPress={() => setImages(images.filter((_, j) => j !== i))}>
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addImg} onPress={pickImage}>
          <Text style={styles.addImgText}>+ Thêm ảnh</Text>
        </TouchableOpacity>
      </View>

      <Button title="Tạo tour" onPress={submit} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  label: {fontSize: SIZES.body, color: COLORS.primary, marginBottom: 6, fontWeight: '600'},
  dropdown: {backgroundColor: COLORS.inputBg, borderRadius: SIZES.radius, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 8},
  dropdownText: {color: COLORS.text},
  dropItem: {paddingVertical: 10, paddingHorizontal: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  dropItemText: {color: COLORS.text},
  statusRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16},
  chip: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border},
  chipActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  chipText: {fontSize: responsive(12), color: COLORS.text},
  chipTextActive: {color: COLORS.white},
  imagesRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16},
  imgWrap: {position: 'relative'},
  imgThumb: {width: responsive(70), height: responsive(70), borderRadius: 8},
  removeImg: {position: 'absolute', top: -4, right: -4, backgroundColor: COLORS.danger, borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center'},
  removeText: {color: COLORS.white, fontSize: 12, fontWeight: '700'},
  addImg: {width: responsive(70), height: responsive(70), borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center'},
  addImgText: {fontSize: responsive(10), color: COLORS.textLight, textAlign: 'center'},
});

export default CreateTourScreen;
