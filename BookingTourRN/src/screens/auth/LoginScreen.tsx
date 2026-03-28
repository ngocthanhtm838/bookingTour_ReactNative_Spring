import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import {COLORS, SIZES, responsive} from '../../theme';
import {authApi} from '../../api/services';
import {TokenStore} from '../../store/auth';
import api from '../../api/client';

const LoginScreen = ({navigation}: any) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      Alert.alert('Thông báo', 'Nhập username và mật khẩu');
      return;
    }
    setLoading(true);
    try {
      const res = await authApi.login({username: username.trim(), password});
      const data = res.data?.data;
      const token = data?.accessToken;
      const role = data?.role || 'CUSTOMER';
      await TokenStore.save(token);
      await TokenStore.saveRole(role);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      let routeName = 'CustomerTabs';
      if (role === 'ADMIN') routeName = 'AdminTabs';
      else if (role === 'PROVIDER') routeName = 'ProviderTabs';

      navigation.reset({index: 0, routes: [{name: routeName}]});
    } catch (e: any) {
      Alert.alert('Lỗi', 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Đăng Nhập</Text>
        <Text style={styles.subtitle}>Booking Tour</Text>
      </View>
      <Input
        label="Username"
        value={username}
        onChangeText={setUsername}
        placeholder="Nhập username"
        autoCapitalize="none"
      />
      <Input
        label="Mật khẩu"
        value={password}
        onChangeText={setPassword}
        placeholder="Nhập mật khẩu"
        secureTextEntry
      />
      <Button title="Đăng nhập" onPress={handleLogin} loading={loading} />
      <View style={styles.links}>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Đăng ký</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.link}>Quên mật khẩu?</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {alignItems: 'center', marginVertical: responsive(30)},
  title: {fontSize: SIZES.h1, fontWeight: '800', color: COLORS.primary},
  subtitle: {fontSize: SIZES.h3, color: COLORS.textLight, marginTop: 4},
  links: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsive(16),
  },
  link: {color: COLORS.primary, fontSize: SIZES.body, fontWeight: '600'},
});

export default LoginScreen;
