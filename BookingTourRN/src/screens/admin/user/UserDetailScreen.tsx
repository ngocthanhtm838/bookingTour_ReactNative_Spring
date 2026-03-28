import React, {useState, useCallback} from 'react';
import {View, Text, Image, StyleSheet, Alert} from 'react-native';
import {useNavigation, useRoute, useFocusEffect} from '@react-navigation/native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminUserApi} from '../../../api/services';
import {UserProfile} from '../../../types';

const UserDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {userId} = route.params;
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadDetail = async () => {
    try {
      setLoading(true);
      const res = await adminUserApi.detail(userId);
      const d = res.data?.data;
      setUser(d ? {...d, active: d.is_active ?? d.active} : null);
    } catch {
      Alert.alert('Lỗi', 'Không thể tải thông tin người dùng');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { loadDetail(); }, [userId]));

  const handleAction = async (action: () => Promise<any>, successMsg: string) => {
    try {
      setActionLoading(true);
      await action();
      Alert.alert('Thành công', successMsg);
      loadDetail();
    } catch {
      Alert.alert('Lỗi', 'Thao tác thất bại');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Xác nhận', 'Bạn có chắc muốn xoá người dùng này?', [
      {text: 'Huỷ', style: 'cancel'},
      {text: 'Xoá', style: 'destructive', onPress: () => handleAction(() => adminUserApi.delete(userId), 'Đã xoá người dùng').then(() => navigation.goBack())},
    ]);
  };

  if (loading) return <LoadingOverlay />;
  if (!user) return <LoadingOverlay />;

  const isActive = user.active === true;

  return (
    <ScreenWrapper>
      <View style={styles.avatarRow}>
        {user.avatarUrl ? (
          <Image source={{uri: user.avatarUrl}} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{(user.fullName || user.username || '?')[0].toUpperCase()}</Text>
          </View>
        )}
      </View>

      <Text style={styles.name}>{user.fullName || user.username}</Text>

      <View style={styles.chipRow}>
        <Text style={[styles.chip, {backgroundColor: COLORS.primary}]}>{user.role}</Text>
        <Text style={[styles.chip, {backgroundColor: isActive ? COLORS.success : COLORS.danger}]}>
          {isActive ? 'Hoạt động' : 'Bị khoá'}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <InfoRow label="Email" value={user.email} />
        <InfoRow label="Số điện thoại" value={user.phoneNumber} />
        <InfoRow label="Địa chỉ" value={user.address} />
        <InfoRow label="Ngày sinh" value={user.dateOfBirth} />
        <InfoRow label="CCCD/Passport" value={user.cccdPassport} />
      </View>

      <View style={styles.actions}>
        <Button
          title="Khoá tài khoản"
          variant="danger"
          onPress={() => handleAction(() => adminUserApi.lock(userId), 'Đã khoá tài khoản')}
          disabled={!isActive || actionLoading}
          loading={actionLoading}
        />
        <Button
          title="Mở khoá tài khoản"
          variant="secondary"
          onPress={() => handleAction(() => adminUserApi.unlock(userId), 'Đã mở khoá tài khoản')}
          disabled={isActive || actionLoading}
          loading={actionLoading}
        />
        <Button
          title="Chỉnh sửa"
          variant="outline"
          onPress={() => navigation.navigate('AdminEditUser', {userId})}
        />
        <Button
          title="Xoá người dùng"
          variant="danger"
          onPress={handleDelete}
          disabled={actionLoading}
        />
      </View>
    </ScreenWrapper>
  );
};

const InfoRow: React.FC<{label: string; value?: string}> = ({label, value}) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value || '—'}</Text>
  </View>
);

const styles = StyleSheet.create({
  avatarRow: {alignItems: 'center', marginBottom: responsive(12)},
  avatar: {width: responsive(90), height: responsive(90), borderRadius: responsive(45)},
  avatarPlaceholder: {backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center'},
  avatarText: {fontSize: responsive(36), color: COLORS.white, fontWeight: '700'},
  name: {fontSize: SIZES.h2, fontWeight: '700', color: COLORS.text, textAlign: 'center', marginBottom: 8},
  chipRow: {flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: responsive(20)},
  chip: {
    fontSize: SIZES.small,
    color: COLORS.white,
    paddingHorizontal: responsive(12),
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: responsive(16),
    marginBottom: responsive(20),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  infoRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: responsive(8), borderBottomWidth: 0.5, borderBottomColor: COLORS.border},
  infoLabel: {fontSize: SIZES.body, color: COLORS.textLight, fontWeight: '500'},
  infoValue: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600', maxWidth: '60%', textAlign: 'right'},
  actions: {gap: 4},
});

export default UserDetailScreen;
