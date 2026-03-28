import React, {useState, useEffect} from 'react';
import {View, Text, Image, StyleSheet, Alert} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {mapGenderToVi} from '../../../utils/format';
import {userApi} from '../../../api/services';
import api from '../../../api/client';
import {TokenStore} from '../../../store/auth';
import {UserProfile} from '../../../types';

const ProfileScreen = ({navigation}: any) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => load());
    return unsubscribe;
  }, [navigation]);

  const load = async () => {
    try {
      const res = await userApi.me();
      setProfile(res.data?.data);
    } catch {}
    setLoading(false);
  };

  const logout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      {text: 'Hủy'},
      {
        text: 'Đăng xuất',
        style: 'destructive',
        onPress: () => {
          (async () => {
            try {
              await TokenStore.clear();
            } catch {}
            delete api.defaults.headers.common.Authorization;
            navigation.reset({index: 0, routes: [{name: 'Login'}]});
          })();
        },
      },
    ]);
  };

  if (loading) return <LoadingOverlay />;
  if (!profile) return null;

  const InfoRow = ({label, value}: {label: string; value?: string}) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '-'}</Text>
    </View>
  );

  return (
    <ScreenWrapper>
      <View style={styles.avatarSection}>
        {profile.avatarUrl ? (
          <Image source={{uri: profile.avatarUrl}} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{(profile.fullName || profile.username || '?')[0].toUpperCase()}</Text>
          </View>
        )}
        <Text style={styles.displayName}>{profile.fullName || profile.username}</Text>
      </View>

      <View style={styles.card}>
        <InfoRow label="Username" value={profile.username} />
        <InfoRow label="Email" value={profile.email} />
        <InfoRow label="Họ tên" value={profile.fullName} />
        <InfoRow label="SĐT" value={profile.phoneNumber} />
        <InfoRow label="Giới tính" value={mapGenderToVi(profile.gender || null)} />
        <InfoRow label="Ngày sinh" value={profile.dateOfBirth} />
        <InfoRow label="CCCD/Passport" value={profile.cccdPassport} />
        <InfoRow label="Địa chỉ" value={profile.address} />
        <InfoRow label="Vai trò" value={profile.role} />
      </View>

      <Button title="Cập nhật hồ sơ" onPress={() => navigation.navigate('UpdateProfile')} />
      <Button title="Đổi mật khẩu" onPress={() => navigation.navigate('ChangePassword')} variant="secondary" />
      <Button title="Đăng xuất" onPress={logout} variant="danger" />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  avatarSection: {alignItems: 'center', marginBottom: 20},
  avatar: {width: responsive(90), height: responsive(90), borderRadius: responsive(45), marginBottom: 10},
  avatarPlaceholder: {backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center'},
  avatarText: {fontSize: responsive(36), color: COLORS.white, fontWeight: '800'},
  displayName: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16},
  infoRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  infoLabel: {fontSize: SIZES.body, color: COLORS.textLight, flex: 1},
  infoValue: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600', flex: 1.5, textAlign: 'right'},
});

export default ProfileScreen;
