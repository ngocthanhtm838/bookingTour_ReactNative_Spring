import React from 'react';
import {TextInput, StyleSheet, View, Text, TextInputProps} from 'react-native';
import {COLORS, SIZES, responsive} from '../theme';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

const Input: React.FC<Props> = ({label, error, style, ...rest}) => (
  <View style={styles.container}>
    {label && <Text style={styles.label}>{label}</Text>}
    <TextInput
      style={[styles.input, error && styles.inputError, style]}
      placeholderTextColor={COLORS.textLight}
      {...rest}
    />
    {error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: {marginBottom: responsive(12)},
  label: {fontSize: SIZES.body, color: COLORS.primary, marginBottom: 6, fontWeight: '600'},
  input: {
    backgroundColor: COLORS.inputBg,
    borderRadius: SIZES.radius,
    paddingHorizontal: responsive(14),
    paddingVertical: responsive(12),
    fontSize: SIZES.body,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputError: {borderColor: COLORS.danger},
  error: {fontSize: SIZES.small, color: COLORS.danger, marginTop: 4},
});

export default Input;
