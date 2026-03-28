import React, {useState} from 'react';
import {View, Text, StyleSheet, Alert, Image, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminUserApi} from '../../../api/services';

const CreateProviderScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    fullName: '',
    dateOfBirth: '',
    cccdPassport: '',
    address: '',
  });
  const [avatar, setAvatar] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const set = (key: string, value: string) => setForm(prev => ({...prev, [key]: value}));

  const pickAvatar = async () => {
    try {
      const result = await launchImageLibrary({mediaType: 'photo', quality: 0.8});
      if (result.assets?.[0]) setAvatar(result.assets[0]);
    } catch {}
  };

  const handleSubmit = async () => {
    if (!form.username || !form.email || !form.password) {
      Alert.alert('Lỗi', 'Vui lòng nhập username, email và mật khẩu');
      return;
    }
    try {
      setLoading(true);
      const profile = {
        username: form.username,
        email: form.email,
        password: form.password,
        phoneNumber: form.phone,
        fullName: form.fullName,
        dateOfBirth: form.dateOfBirth || undefined,
        cccdPassport: form.cccdPassport || undefined,
        address: form.address || undefined,
      };

      if (avatar) {
        const formData = new FormData();
        formData.append('profile', JSON.stringify(profile));
        formData.append('avatar', {uri: avatar.uri, name: avatar.fileName || 'avatar.jpg', type: avatar.type || 'image/jpeg'} as any);
        await adminUserApi.createProviderMultipart(formData);
      } else {
        await adminUserApi.createProvider(profile);
      }
      Alert.alert('Thành công', 'Đã tạo Provider', [{text: 'OK', onPress: () => navigation.goBack()}]);
    } catch (e: any) {
      Alert.alert('Lỗi', e?.response?.data?.message || 'Tạo Provider thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Tạo Provider mới</Text>

      <TouchableOpacity style={styles.avatarPicker} onPress={pickAvatar}>
        {avatar ? (
          <Image source={{uri: avatar.uri}} style={styles.avatarImg} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarIcon}>📷</Text>
            <Text style={styles.avatarHint}>Chọn ảnh đại diện</Text>
          </View>
        )}
      </TouchableOpacity>

      <Input label="Tên đăng nhập *" placeholder="username" value={form.username} onChangeText={v => set('username', v)} />
      <Input label="Email *" placeholder="email@example.com" value={form.email} onChangeText={v => set('email', v)} keyboardType="email-address" autoCapitalize="none" />
      <Input label="Mật khẩu *" placeholder="••••••" value={form.password} onChangeText={v => set('password', v)} secureTextEntry />
      <Input label="Họ tên" placeholder="Nguyễn Văn A" value={form.fullName} onChangeText={v => set('fullName', v)} />
      <Input label="Số điện thoại" placeholder="0901234567" value={form.phone} onChangeText={v => set('phone', v)} keyboardType="phone-pad" />
      <Input label="Ngày sinh" placeholder="yyyy-MM-dd" value={form.dateOfBirth} onChangeText={v => set('dateOfBirth', v)} />
      <Input label="CCCD/Passport" placeholder="0123456789" value={form.cccdPassport} onChangeText={v => set('cccdPassport', v)} />
      <Input label="Địa chỉ" placeholder="123 Đường ABC" value={form.address} onChangeText={v => set('address', v)} />

      <Button title="Tạo Provider" onPress={handleSubmit} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '700', color: COLORS.primary, marginBottom: responsive(20)},
  avatarPicker: {alignItems: 'center', marginBottom: responsive(20)},
  avatarImg: {width: responsive(100), height: responsive(100), borderRadius: responsive(50)},
  avatarPlaceholder: {
    width: responsive(100),
    height: responsive(100),
    borderRadius: responsive(50),
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {fontSize: responsive(28)},
  avatarHint: {fontSize: SIZES.small, color: COLORS.textLight, marginTop: 4},
});

export default CreateProviderScreen;
