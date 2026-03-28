import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import {COLORS, SIZES, responsive} from '../../theme';
import {authApi} from '../../api/services';

type Step = 'email' | 'otp' | 'reset';

const OTP_LENGTH = 6;

const ForgotPasswordScreen = ({navigation}: any) => {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const otpRefs = useRef<(TextInput | null)[]>([]);

  const handleSendOtp = async () => {
    if (!email.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập email');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Thông báo', 'Email không hợp lệ');
      return;
    }
    setLoading(true);
    try {
      await authApi.forgotRequest({email: email.trim()});
      Alert.alert('Thành công', 'Mã OTP đã được gửi đến email của bạn');
      setStep('otp');
    } catch (e: any) {
      const msg = e.response?.data?.message || 'Gửi OTP thất bại';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '');
    const updated = [...otp];
    updated[index] = digit;
    setOtp(updated);

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ mã OTP');
      return;
    }
    setStep('reset');
  };

  const handleResetPassword = async () => {
    if (!newPassword) {
      Alert.alert('Thông báo', 'Vui lòng nhập mật khẩu mới');
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert('Thông báo', 'Mật khẩu tối thiểu 6 ký tự');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Thông báo', 'Mật khẩu không khớp');
      return;
    }
    setLoading(true);
    try {
      await authApi.forgotReset({
        email: email.trim(),
        otp: otp.join(''),
        newPassword,
      });
      Alert.alert(
        'Thành công',
        'Đặt lại mật khẩu thành công! Vui lòng đăng nhập.',
        [{text: 'OK', onPress: () => navigation.navigate('Login')}],
      );
    } catch (e: any) {
      const msg = e.response?.data?.message || 'Đặt lại mật khẩu thất bại';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepRow}>
      {(['email', 'otp', 'reset'] as Step[]).map((s, i) => (
        <View key={s} style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              (step === s || i < ['email', 'otp', 'reset'].indexOf(step)) &&
                styles.stepCircleActive,
            ]}>
            <Text
              style={[
                styles.stepNumber,
                (step === s || i < ['email', 'otp', 'reset'].indexOf(step)) &&
                  styles.stepNumberActive,
              ]}>
              {i + 1}
            </Text>
          </View>
          {i < 2 && (
            <View
              style={[
                styles.stepLine,
                i < ['email', 'otp', 'reset'].indexOf(step) &&
                  styles.stepLineActive,
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

  const renderEmailStep = () => (
    <>
      <Text style={styles.stepTitle}>Nhập email</Text>
      <Text style={styles.stepDesc}>
        Chúng tôi sẽ gửi mã xác thực đến email của bạn
      </Text>
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="Nhập email đã đăng ký"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Button title="Gửi mã OTP" onPress={handleSendOtp} loading={loading} />
    </>
  );

  const renderOtpStep = () => (
    <>
      <Text style={styles.stepTitle}>Nhập mã OTP</Text>
      <Text style={styles.stepDesc}>
        Mã xác thực 6 chữ số đã gửi đến {email}
      </Text>
      <View style={styles.otpRow}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => {
              otpRefs.current[index] = ref;
            }}
            style={[styles.otpInput, digit ? styles.otpInputFilled : null]}
            value={digit}
            onChangeText={text => handleOtpChange(text, index)}
            onKeyPress={({nativeEvent}) =>
              handleOtpKeyPress(nativeEvent.key, index)
            }
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectTextOnFocus
          />
        ))}
      </View>
      <Button title="Xác nhận" onPress={handleVerifyOtp} />
      <TouchableOpacity
        style={styles.resendBtn}
        onPress={handleSendOtp}
        disabled={loading}>
        <Text style={styles.resendText}>Gửi lại mã OTP</Text>
      </TouchableOpacity>
    </>
  );

  const renderResetStep = () => (
    <>
      <Text style={styles.stepTitle}>Đặt mật khẩu mới</Text>
      <Text style={styles.stepDesc}>Nhập mật khẩu mới cho tài khoản</Text>
      <Input
        label="Mật khẩu mới"
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="Nhập mật khẩu mới"
        secureTextEntry
      />
      <Input
        label="Xác nhận mật khẩu"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Nhập lại mật khẩu mới"
        secureTextEntry
      />
      <Button
        title="Đặt lại mật khẩu"
        onPress={handleResetPassword}
        loading={loading}
      />
    </>
  );

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            if (step === 'otp') setStep('email');
            else if (step === 'reset') setStep('otp');
            else navigation.goBack();
          }}>
          <Text style={styles.backText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Quên mật khẩu</Text>
      </View>
      {renderStepIndicator()}
      <View style={styles.content}>
        {step === 'email' && renderEmailStep()}
        {step === 'otp' && renderOtpStep()}
        {step === 'reset' && renderResetStep()}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {marginTop: responsive(10)},
  backBtn: {marginBottom: responsive(8)},
  backText: {fontSize: SIZES.body, color: COLORS.primary, fontWeight: '600'},
  title: {
    fontSize: SIZES.h1,
    fontWeight: '800',
    color: COLORS.primary,
    textAlign: 'center',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: responsive(24),
  },
  stepItem: {flexDirection: 'row', alignItems: 'center'},
  stepCircle: {
    width: responsive(32),
    height: responsive(32),
    borderRadius: responsive(16),
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  stepNumber: {fontSize: SIZES.body, fontWeight: '700', color: COLORS.border},
  stepNumberActive: {color: COLORS.white},
  stepLine: {
    width: responsive(40),
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: responsive(4),
  },
  stepLineActive: {backgroundColor: COLORS.primary},
  content: {marginTop: responsive(8)},
  stepTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: responsive(6),
  },
  stepDesc: {
    fontSize: SIZES.body,
    color: COLORS.textLight,
    marginBottom: responsive(20),
    lineHeight: 20,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsive(20),
  },
  otpInput: {
    width: responsive(46),
    height: responsive(52),
    borderRadius: SIZES.radius,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.inputBg,
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.text,
  },
  otpInputFilled: {borderColor: COLORS.primary},
  resendBtn: {alignItems: 'center', marginTop: responsive(12)},
  resendText: {
    fontSize: SIZES.body,
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default ForgotPasswordScreen;
