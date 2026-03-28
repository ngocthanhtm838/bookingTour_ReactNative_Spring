import React from 'react';
import {TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle} from 'react-native';
import {COLORS, SIZES, responsive} from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  style?: ViewStyle;
}

const Button: React.FC<Props> = ({title, onPress, loading, disabled, variant = 'primary', style}) => {
  const bgColor = variant === 'primary' ? COLORS.primary
    : variant === 'danger' ? COLORS.danger
    : variant === 'outline' ? 'transparent'
    : COLORS.accent;

  return (
    <TouchableOpacity
      style={[styles.btn, {backgroundColor: bgColor}, variant === 'outline' && styles.outline, (disabled || loading) && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}>
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderRadius: SIZES.radius,
    paddingVertical: responsive(14),
    paddingHorizontal: responsive(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: responsive(6),
  },
  text: {color: COLORS.white, fontSize: SIZES.body, fontWeight: '700'},
  disabled: {opacity: 0.6},
  outline: {borderWidth: 1.5, borderColor: COLORS.primary},
  outlineText: {color: COLORS.primary},
});

export default Button;
