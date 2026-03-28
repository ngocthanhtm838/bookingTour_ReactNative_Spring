import React, {useState, useEffect} from 'react';
import {Text, Image, StyleSheet, Alert, TouchableOpacity, View} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminCategoryApi} from '../../../api/services';
import {launchImageLibrary} from 'react-native-image-picker';

const EditCategoryScreen = ({navigation, route}: any) => {
  const categoryId = route.params?.categoryId;
  const [name, setName] = useState('');
  const [iconUri, setIconUri] = useState<string | null>(null);
  const [iconFile, setIconFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    adminCategoryApi.detail(categoryId).then(res => {
      const d = res.data?.data;
      if (d) { setName(d.name || ''); setIconUri(d.iconUrl || null); }
    }).catch(() => {});
  }, []);

  const pickIcon = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) { setIconFile(res.assets[0]); setIconUri(res.assets[0].uri || null); }
    });
  };

  const save = async () => {
    if (!name.trim()) { Alert.alert('Thông báo', 'Nhập tên'); return; }
    const formData = new FormData();
    formData.append('category', JSON.stringify({name: name.trim()}));
    if (iconFile) formData.append('icon', {uri: iconFile.uri, type: iconFile.type || 'image/png', name: iconFile.fileName || 'icon.png'} as any);

    setLoading(true);
    try {
      await adminCategoryApi.update(categoryId, formData);
      Alert.alert('Thành công', 'Đã lưu');
      navigation.goBack();
    } catch { Alert.alert('Lỗi', 'Cập nhật thất bại'); }
    setLoading(false);
  };

  const del = async () => {
    Alert.alert('Xác nhận', 'Xoá danh mục này?', [
      {text: 'Hủy'},
      {text: 'Xoá', style: 'destructive', onPress: async () => {
        try {
          await adminCategoryApi.delete(categoryId);
          Alert.alert('Đã xoá');
          navigation.goBack();
        } catch {}
      }},
    ]);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Sửa danh mục</Text>
      <Input label="Tên" value={name} onChangeText={setName} />
      <TouchableOpacity style={styles.iconPicker} onPress={pickIcon}>
        {iconUri ? <Image source={{uri: iconUri}} style={styles.icon} /> : (
          <View style={[styles.icon, styles.iconPlaceholder]}><Text style={styles.iconText}>+ Icon</Text></View>
        )}
      </TouchableOpacity>
      <Button title="Lưu" onPress={save} loading={loading} />
      <Button title="Xoá danh mục" onPress={del} variant="danger" />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  iconPicker: {alignItems: 'center', marginBottom: 20},
  icon: {width: responsive(80), height: responsive(80), borderRadius: SIZES.radius},
  iconPlaceholder: {backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center'},
  iconText: {color: COLORS.textLight},
});

export default EditCategoryScreen;
