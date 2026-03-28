import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, responsive} from '../theme';

const EmptyState: React.FC<{message?: string}> = ({message = 'Không có dữ liệu'}) => (
  <View style={styles.container}>
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: responsive(40)},
  text: {fontSize: responsive(14), color: COLORS.textLight, textAlign: 'center'},
});

export default EmptyState;
