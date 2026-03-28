import React, {useState} from 'react';
import {Text, Image, StyleSheet, Alert, TouchableOpacity, View} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminCategoryApi} from '../../../api/services';
import {launchImageLibrary} from 'react-native-image-picker';

const CreateCategoryScreen = ({navigation}: any) => {
  const [name, setName] = useState('');
  const [iconFile, setIconFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const pickIcon = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) setIconFile(res.assets[0]);
    });
  };

  const create = async () => {
    if (!name.trim()) { Alert.alert('Thông báo', 'Nhập tên danh mục'); return; }
    const formData = new FormData();
    formData.append('category', JSON.stringify({name: name.trim()}));
    if (iconFile) formData.append('icon', {uri: iconFile.uri, type: iconFile.type || 'image/png', name: iconFile.fileName || 'icon.png'} as any);

    setLoading(true);
    try {
      await adminCategoryApi.create(formData);
      Alert.alert('Thành công', 'Đã tạo danh mục');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Tạo thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Tạo danh mục</Text>
      <Input label="Tên danh mục" value={name} onChangeText={setName} />
      <TouchableOpacity style={styles.iconPicker} onPress={pickIcon}>
        {iconFile ? <Image source={{uri: iconFile.uri}} style={styles.icon} /> : (
          <View style={[styles.icon, styles.iconPlaceholder]}><Text style={styles.iconText}>+ Icon</Text></View>
        )}
      </TouchableOpacity>
      <Button title="Tạo" onPress={create} loading={loading} />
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

export default CreateCategoryScreen;
