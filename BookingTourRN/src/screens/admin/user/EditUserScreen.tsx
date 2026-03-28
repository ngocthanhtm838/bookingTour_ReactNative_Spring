import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, Alert, Image, TouchableOpacity} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminUserApi} from '../../../api/services';

const EditUserScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {userId} = route.params;

  const [form, setForm] = useState({
    email: '',
    fullName: '',
    phone: '',
    dateOfBirth: '',
    cccdPassport: '',
    address: '',
  });
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>();
  const [newAvatar, setNewAvatar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const set = (key: string, value: string) => setForm(prev => ({...prev, [key]: value}));

  useEffect(() => {
    (async () => {
      try {
        const res = await adminUserApi.detail(userId);
        const u = res.data?.data;
        setForm({
          email: u.email || '',
          fullName: u.fullName || '',
          phone: u.phoneNumber || '',
          dateOfBirth: u.dateOfBirth || '',
          cccdPassport: u.cccdPassport || '',
          address: u.address || '',
        });
        setAvatarUrl(u.avatarUrl);
      } catch {
        Alert.alert('Lỗi', 'Không thể tải thông tin');
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  const pickAvatar = async () => {
    try {
      const result = await launchImageLibrary({mediaType: 'photo', quality: 0.8});
      if (result.assets?.[0]) setNewAvatar(result.assets[0]);
    } catch {}
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const profile = {
        email: form.email,
        fullName: form.fullName,
        phoneNumber: form.phone,
        dateOfBirth: form.dateOfBirth || undefined,
        cccdPassport: form.cccdPassport || undefined,
        address: form.address || undefined,
      };

      if (newAvatar) {
        const formData = new FormData();
        formData.append('profile', JSON.stringify(profile));
        formData.append('avatar', {uri: newAvatar.uri, name: newAvatar.fileName || 'avatar.jpg', type: newAvatar.type || 'image/jpeg'} as any);
        await adminUserApi.updateMultipart(userId, formData);
      } else {
        await adminUserApi.updateJson(userId, profile);
      }
      Alert.alert('Thành công', 'Đã cập nhật thông tin', [{text: 'OK', onPress: () => navigation.goBack()}]);
    } catch (e: any) {
      Alert.alert('Lỗi', e?.response?.data?.message || 'Cập nhật thất bại');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingOverlay />;

  const displayUri = newAvatar?.uri || avatarUrl;

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Chỉnh sửa người dùng</Text>

      <TouchableOpacity style={styles.avatarPicker} onPress={pickAvatar}>
        {displayUri ? (
          <Image source={{uri: displayUri}} style={styles.avatarImg} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarIcon}>📷</Text>
            <Text style={styles.avatarHint}>Đổi ảnh</Text>
          </View>
        )}
      </TouchableOpacity>

      <Input label="Email" value={form.email} onChangeText={v => set('email', v)} keyboardType="email-address" autoCapitalize="none" />
      <Input label="Họ tên" value={form.fullName} onChangeText={v => set('fullName', v)} />
      <Input label="Số điện thoại" value={form.phone} onChangeText={v => set('phone', v)} keyboardType="phone-pad" />
      <Input label="Ngày sinh" placeholder="yyyy-MM-dd" value={form.dateOfBirth} onChangeText={v => set('dateOfBirth', v)} />
      <Input label="CCCD/Passport" value={form.cccdPassport} onChangeText={v => set('cccdPassport', v)} />
      <Input label="Địa chỉ" value={form.address} onChangeText={v => set('address', v)} />

      <Button title="Lưu thay đổi" onPress={handleSave} loading={saving} />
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

export default EditUserScreen;
