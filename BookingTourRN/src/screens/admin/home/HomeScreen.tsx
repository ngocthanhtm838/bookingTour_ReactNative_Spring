import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import {COLORS, SIZES, responsive} from '../../../theme';

const cards = [
  {key: 'Users', icon: '👥', label: 'Người dùng', screen: 'Users'},
  {key: 'Categories', icon: '📂', label: 'Danh mục', screen: 'Danh mục'},
  {key: 'Tours', icon: '🗺️', label: 'Tour', screen: 'Tours'},
  {key: 'Revenue', icon: '💰', label: 'Doanh thu', screen: 'AdminRevenue'},
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Quản trị hệ thống</Text>
      <Text style={styles.subtitle}>Chọn chức năng quản lý</Text>
      <View style={styles.grid}>
        {cards.map(c => (
          <TouchableOpacity
            key={c.key}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate(c.screen)}>
            <Text style={styles.icon}>{c.icon}</Text>
            <Text style={styles.cardLabel}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h1, fontWeight: '700', color: COLORS.primary, marginBottom: 4},
  subtitle: {fontSize: SIZES.body, color: COLORS.textLight, marginBottom: responsive(24)},
  grid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between'},
  card: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingVertical: responsive(28),
    alignItems: 'center',
    marginBottom: responsive(14),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  icon: {fontSize: responsive(36), marginBottom: responsive(8)},
  cardLabel: {fontSize: SIZES.h3, fontWeight: '600', color: COLORS.text},
});

export default HomeScreen;
