import React, {useState} from 'react';
import {Text, StyleSheet, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES} from '../../../theme';
import {userApi} from '../../../api/services';

const ChangePasswordScreen = ({navigation}: any) => {
  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!current || !newPass) {
      Alert.alert('Thông báo', 'Nhập đủ mật khẩu');
      return;
    }
    setLoading(true);
    try {
      await userApi.changePassword({currentPassword: current, newPassword: newPass});
      Alert.alert('Thành công', 'Đổi mật khẩu thành công');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Đổi mật khẩu thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Đổi mật khẩu</Text>
      <Input label="Mật khẩu hiện tại" value={current} onChangeText={setCurrent} secureTextEntry />
      <Input label="Mật khẩu mới" value={newPass} onChangeText={setNewPass} secureTextEntry />
      <Button title="Đổi mật khẩu" onPress={submit} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
});

export default ChangePasswordScreen;
