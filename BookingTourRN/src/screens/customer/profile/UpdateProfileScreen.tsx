import React, {useState, useEffect} from 'react';
import {View, Text, Image, StyleSheet, Alert, Platform, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {mapGenderToVi, mapGenderToEnum} from '../../../utils/format';
import {userApi} from '../../../api/services';
import {launchImageLibrary} from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

const GENDERS = ['Nam', 'Nữ', 'Khác'];

const UpdateProfileScreen = ({navigation}: any) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [cccd, setCccd] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showDate, setShowDate] = useState(false);

  useEffect(() => {
    userApi.me().then(res => {
      const d = res.data?.data;
      if (d) {
        setFullName(d.fullName || '');
        setPhone(d.phoneNumber || '');
        setAddress(d.address || '');
        setGender(mapGenderToVi(d.gender || null));
        setDob(d.dateOfBirth || '');
        setCccd(d.cccdPassport || '');
        setAvatarUri(d.avatarUrl || null);
      }
    }).catch(() => {});
  }, []);

  const pickAvatar = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) {
        const asset = res.assets[0];
        setAvatarUri(asset.uri || null);
        setAvatarFile(asset);
      }
    });
  };

  const save = async () => {
    const profile: any = {};
    if (fullName) profile.fullName = fullName;
    if (phone) profile.phoneNumber = phone;
    if (address) profile.address = address;
    const gEnum = mapGenderToEnum(gender);
    if (gEnum) profile.gender = gEnum;
    if (dob) profile.dateOfBirth = dob;
    if (cccd) profile.cccdPassport = cccd;

    const formData = new FormData();
    formData.append('profile', JSON.stringify(profile));
    if (avatarFile) {
      formData.append('avatar', {uri: avatarFile.uri, type: avatarFile.type || 'image/jpeg', name: avatarFile.fileName || 'avatar.jpg'} as any);
    }

    setLoading(true);
    try {
      await userApi.updateProfile(formData);
      Alert.alert('Thành công', 'Cập nhật thành công');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Cập nhật thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Cập nhật hồ sơ</Text>

      <TouchableOpacity style={styles.avatarSection} onPress={pickAvatar}>
        {avatarUri ? (
          <Image source={{uri: avatarUri}} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>+</Text>
          </View>
        )}
        <Text style={styles.pickText}>Chọn ảnh</Text>
      </TouchableOpacity>

      <Input label="Họ tên" value={fullName} onChangeText={setFullName} />
      <Input label="SĐT" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Input label="Địa chỉ" value={address} onChangeText={setAddress} />
      <Input label="CCCD/Passport" value={cccd} onChangeText={setCccd} />

      <Text style={styles.label}>Giới tính</Text>
      <View style={styles.genderRow}>
        {GENDERS.map(g => (
          <TouchableOpacity
            key={g}
            style={[styles.genderBtn, gender === g && styles.genderBtnActive]}
            onPress={() => setGender(g)}>
            <Text style={[styles.genderText, gender === g && styles.genderTextActive]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity onPress={() => setShowDate(true)}>
        <Input label="Ngày sinh" value={dob} placeholder="YYYY-MM-DD" editable={false} pointerEvents="none" />
      </TouchableOpacity>
      {showDate && (
        <DateTimePicker
          value={dob ? new Date(dob) : new Date()}
          mode="date"
          display="default"
          onChange={(_, d) => {
            setShowDate(Platform.OS === 'ios');
            if (d) {
              const y = d.getFullYear();
              const m = String(d.getMonth() + 1).padStart(2, '0');
              const dd = String(d.getDate()).padStart(2, '0');
              setDob(`${y}-${m}-${dd}`);
            }
          }}
        />
      )}

      <Button title="Lưu thay đổi" onPress={save} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  avatarSection: {alignItems: 'center', marginBottom: 20},
  avatar: {width: responsive(80), height: responsive(80), borderRadius: responsive(40)},
  avatarPlaceholder: {backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center'},
  avatarText: {fontSize: responsive(30), color: COLORS.textLight},
  pickText: {fontSize: SIZES.small, color: COLORS.primary, marginTop: 6},
  label: {fontSize: SIZES.body, color: COLORS.primary, marginBottom: 6, fontWeight: '600'},
  genderRow: {flexDirection: 'row', gap: 8, marginBottom: 12},
  genderBtn: {flex: 1, paddingVertical: 10, borderRadius: SIZES.radius, backgroundColor: COLORS.card, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border},
  genderBtnActive: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
  genderText: {color: COLORS.text, fontSize: SIZES.body},
  genderTextActive: {color: COLORS.white, fontWeight: '700'},
});

export default UpdateProfileScreen;
