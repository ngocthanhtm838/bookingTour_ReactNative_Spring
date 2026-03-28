import React, {useState, useEffect} from 'react';
import {View, Text, Image, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import {COLORS, SIZES, responsive} from '../../../theme';
import {providerCompanyApi} from '../../../api/services';
import {launchImageLibrary} from 'react-native-image-picker';

const CompanyUpdateScreen = ({navigation}: any) => {
  const [companyName, setCompanyName] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [logoUri, setLogoUri] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    providerCompanyApi.get().then(res => {
      const d = res.data?.data;
      if (d) {
        setCompanyName(d.companyName || '');
        setBankName(d.bankName || '');
        setBankAccount(d.bankAccountNumber || '');
        setLogoUri(d.companyLogoUrl || null);
      }
    }).catch(() => {});
  }, []);

  const pickLogo = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.8}, res => {
      if (res.assets?.[0]) {
        setLogoUri(res.assets[0].uri || null);
        setLogoFile(res.assets[0]);
      }
    });
  };

  const save = async () => {
    const company: any = {};
    if (companyName) company.companyName = companyName;
    if (bankName) company.bankName = bankName;
    if (bankAccount) company.bankAccountNumber = bankAccount;

    const formData = new FormData();
    formData.append('company', JSON.stringify(company));
    if (logoFile) {
      formData.append('logo', {uri: logoFile.uri, type: logoFile.type || 'image/jpeg', name: logoFile.fileName || 'logo.jpg'} as any);
    }

    setLoading(true);
    try {
      await providerCompanyApi.update(formData);
      Alert.alert('Thành công', 'Cập nhật thành công');
      navigation.goBack();
    } catch {
      Alert.alert('Lỗi', 'Cập nhật thất bại');
    }
    setLoading(false);
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Cập nhật công ty</Text>
      <TouchableOpacity style={styles.logoSection} onPress={pickLogo}>
        {logoUri ? <Image source={{uri: logoUri}} style={styles.logo} /> : (
          <View style={[styles.logo, styles.logoPlaceholder]}><Text style={styles.logoText}>+ Logo</Text></View>
        )}
      </TouchableOpacity>
      <Input label="Tên công ty" value={companyName} onChangeText={setCompanyName} />
      <Input label="Ngân hàng" value={bankName} onChangeText={setBankName} />
      <Input label="Số tài khoản" value={bankAccount} onChangeText={setBankAccount} />
      <Button title="Lưu" onPress={save} loading={loading} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: SIZES.h2, fontWeight: '800', color: COLORS.text, marginBottom: 16},
  logoSection: {alignItems: 'center', marginBottom: 20},
  logo: {width: responsive(100), height: responsive(100), borderRadius: SIZES.radius},
  logoPlaceholder: {backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center'},
  logoText: {color: COLORS.textLight, fontSize: SIZES.body},
});

export default CompanyUpdateScreen;
