import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import {COLORS, SIZES, responsive} from '../../theme';
import {authApi} from '../../api/services';

const RegisterScreen = ({navigation}: any) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = 'Vui lòng nhập email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = 'Email không hợp lệ';
    if (!username.trim()) errs.username = 'Vui lòng nhập username';
    else if (username.trim().length < 3)
      errs.username = 'Username tối thiểu 3 ký tự';
    if (!password) errs.password = 'Vui lòng nhập mật khẩu';
    else if (password.length < 6) errs.password = 'Mật khẩu tối thiểu 6 ký tự';
    if (!confirmPassword) errs.confirmPassword = 'Vui lòng xác nhận mật khẩu';
    else if (password !== confirmPassword)
      errs.confirmPassword = 'Mật khẩu không khớp';
    if (phone.trim() && !/^[0-9]{9,11}$/.test(phone.trim()))
      errs.phone = 'Số điện thoại không hợp lệ';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const payload: any = {
        email: email.trim(),
        username: username.trim(),
        password,
      };
      if (phone.trim()) payload.phone = phone.trim();
      if (fullName.trim()) payload.fullName = fullName.trim();

      await authApi.register(payload);
      Alert.alert('Thành công', 'Đăng ký thành công! Vui lòng đăng nhập.', [
        {text: 'OK', onPress: () => navigation.navigate('Login')},
      ]);
    } catch (e: any) {
      const msg =
        e.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Đăng Ký</Text>
        <Text style={styles.subtitle}>Tạo tài khoản mới</Text>
      </View>
      <Input
        label="Email *"
        value={email}
        onChangeText={setEmail}
        placeholder="Nhập email"
        keyboardType="email-address"
        autoCapitalize="none"
        error={errors.email}
      />
      <Input
        label="Username *"
        value={username}
        onChangeText={setUsername}
        placeholder="Nhập username"
        autoCapitalize="none"
        error={errors.username}
      />
      <Input
        label="Họ và tên"
        value={fullName}
        onChangeText={setFullName}
        placeholder="Nhập họ và tên"
      />
      <Input
        label="Số điện thoại"
        value={phone}
        onChangeText={setPhone}
        placeholder="Nhập số điện thoại"
        keyboardType="phone-pad"
        error={errors.phone}
      />
      <Input
        label="Mật khẩu *"
        value={password}
        onChangeText={setPassword}
        placeholder="Nhập mật khẩu"
        secureTextEntry
        error={errors.password}
      />
      <Input
        label="Xác nhận mật khẩu *"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Nhập lại mật khẩu"
        secureTextEntry
        error={errors.confirmPassword}
      />
      <Button title="Đăng ký" onPress={handleRegister} loading={loading} />
      <View style={styles.footer}>
        <Text style={styles.footerText}>Đã có tài khoản? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {alignItems: 'center', marginVertical: responsive(24)},
  title: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.primary},
  subtitle: {fontSize: SIZES.h3, color: COLORS.textLight, marginTop: 4},
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: responsive(16),
  },
  footerText: {fontSize: SIZES.body, color: COLORS.text},
  link: {fontSize: SIZES.body, color: COLORS.primary, fontWeight: '600'},
});

export default RegisterScreen;
