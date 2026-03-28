import React from 'react';
import {ScrollView, StyleSheet, View, StatusBar, KeyboardAvoidingView, Platform, ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '../theme';

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
  style?: ViewStyle;
}

const ScreenWrapper: React.FC<Props> = ({children, scroll = true, style}) => {
  const content = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, style]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.container, style]}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar backgroundColor={COLORS.background} barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {content}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: COLORS.background},
  flex: {flex: 1},
  container: {flex: 1, backgroundColor: COLORS.background, padding: 16},
  scrollContent: {flexGrow: 1, backgroundColor: COLORS.background, padding: 16, paddingBottom: 100},
});

export default ScreenWrapper;
