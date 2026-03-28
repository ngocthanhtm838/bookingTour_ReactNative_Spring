import React, {useState, useCallback} from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import EmptyState from '../../../components/EmptyState';
import {COLORS, SIZES, responsive} from '../../../theme';
import {adminUserApi} from '../../../api/services';
import {UserProfile} from '../../../types';

const UsersScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [keyword, setKeyword] = useState('');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);

  const loadUsers = async (search = '') => {
    try {
      setLoading(true);
      const res = await adminUserApi.list({keyword: search, page: 0, size: 10});
      const content = res.data?.data?.content || [];
      setUsers(content.map((u: any) => ({
        userId: u.userId,
        username: u.username,
        email: u.email,
        fullName: u.fullName,
        phoneNumber: u.phoneNumber,
        address: u.address,
        gender: u.gender,
        dateOfBirth: u.dateOfBirth,
        cccdPassport: u.cccdPassport,
        avatarUrl: u.avatarUrl,
        role: u.role,
        active: u.is_active ?? u.active,
      })));
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadUsers(keyword);
    }, []),
  );

  const roleBadge = (role?: string) => {
    const color = role === 'ADMIN' ? COLORS.danger : role === 'PROVIDER' ? COLORS.warning : COLORS.success;
    return <Text style={[styles.badge, {backgroundColor: color}]}>{role ?? 'N/A'}</Text>;
  };

  const statusBadge = (active?: boolean) => {
    const color = active ? COLORS.success : COLORS.danger;
    const label = active ? 'Hoạt động' : 'Bị khoá';
    return <Text style={[styles.badge, {backgroundColor: color}]}>{label}</Text>;
  };

  const renderItem = ({item}: {item: UserProfile}) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('AdminUserDetail', {userId: item.userId})}>
      <View style={{flex: 1}}>
        <Text style={styles.name}>{item.fullName || item.username}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
      <View style={styles.badges}>
        {roleBadge(item.role)}
        {statusBadge(item.active)}
      </View>
    </TouchableOpacity>
  );

  if (loading && users.length === 0) return <LoadingOverlay />;

  return (
    <ScreenWrapper scroll={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Quản lý người dùng</Text>
        <Button title="Tạo Provider" onPress={() => navigation.navigate('AdminCreateProvider')} style={styles.createBtn} />
      </View>
      <View style={styles.searchRow}>
        <View style={{flex: 1}}>
          <Input placeholder="Tìm kiếm..." value={keyword} onChangeText={setKeyword} />
        </View>
        <Button title="Tìm" onPress={() => loadUsers(keyword)} style={styles.searchBtn} />
      </View>
      <FlatList
        data={users}
        keyExtractor={i => i.userId ?? i.username}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="Không tìm thấy người dùng" />}
        contentContainerStyle={styles.list}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 0},
  title: {fontSize: SIZES.h2, fontWeight: '700', color: COLORS.primary},
  createBtn: {paddingVertical: responsive(8), paddingHorizontal: responsive(14)},
  searchRow: {flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 16, gap: 8},
  searchBtn: {paddingVertical: responsive(12), paddingHorizontal: responsive(16), marginTop: 0},
  list: {padding: 16, paddingBottom: 100, flexGrow: 1},
  item: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: responsive(14),
    marginBottom: responsive(10),
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  name: {fontSize: SIZES.body, fontWeight: '600', color: COLORS.text},
  email: {fontSize: SIZES.small, color: COLORS.textLight, marginTop: 2},
  badges: {flexDirection: 'column', alignItems: 'flex-end', gap: 4},
  badge: {
    fontSize: responsive(10),
    color: COLORS.white,
    paddingHorizontal: responsive(8),
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
    fontWeight: '600',
  },
});

export default UsersScreen;
