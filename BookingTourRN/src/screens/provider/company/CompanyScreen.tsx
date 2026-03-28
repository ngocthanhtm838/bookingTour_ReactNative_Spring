import React, {useState, useEffect} from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Button from '../../../components/Button';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {COLORS, SIZES, responsive} from '../../../theme';
import {providerCompanyApi} from '../../../api/services';

const CompanyScreen = ({navigation}: any) => {
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => load());
    return unsub;
  }, [navigation]);

  const load = async () => {
    try {
      const res = await providerCompanyApi.get();
      setCompany(res.data?.data);
    } catch {}
    setLoading(false);
  };

  if (loading) return <LoadingOverlay />;

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Thông tin công ty</Text>
      {company?.companyLogoUrl && <Image source={{uri: company.companyLogoUrl}} style={styles.logo} />}
      <View style={styles.card}>
        <InfoRow label="Tên công ty" value={company?.companyName} />
        <InfoRow label="Ngân hàng" value={company?.bankName} />
        <InfoRow label="Số tài khoản" value={company?.bankAccountNumber} />
      </View>
      <Button title="Cập nhật" onPress={() => navigation.navigate('ProviderCompanyUpdate')} />
    </ScreenWrapper>
  );
};

const InfoRow = ({label, value}: {label: string; value?: string}) => (
  <View style={infoStyles.row}>
    <Text style={infoStyles.label}>{label}</Text>
    <Text style={infoStyles.value}>{value || '-'}</Text>
  </View>
);
const infoStyles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border},
  label: {fontSize: SIZES.body, color: COLORS.textLight},
  value: {fontSize: SIZES.body, color: COLORS.text, fontWeight: '600', flex: 1, textAlign: 'right'},
});
const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  logo: {width: responsive(120), height: responsive(120), borderRadius: SIZES.radius, alignSelf: 'center', marginBottom: 16},
  card: {backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16},
});

export default CompanyScreen;
