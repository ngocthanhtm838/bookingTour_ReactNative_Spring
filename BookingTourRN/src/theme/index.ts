import {Dimensions, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');
export const COLORS = {
  background: '#FFF7EE',
  primary: '#7F5539',
  primaryDark: '#5D4037',
  accent: '#A67B5B',
  white: '#FFFFFF',
  black: '#000000',
  text: '#4E342E',
  textLight: '#8D6E63',
  border: '#D7CCC8',
  success: '#4CAF50',
  warning: '#FFA000',
  danger: '#E57373',
  card: '#FFFFFF',
  inputBg: '#FFF3E0',
  star: '#FFD700',
};
export const SIZES = {
  width,
  height,
  base: 8,
  font: 14,
  radius: 12,
  padding: 16,
  h1: 28,
  h2: 22,
  h3: 18,
  body: 14,
  small: 12,
};
export const responsive = (size: number) => {
  const scale = width / 375;
  return Math.round(size * scale);
};
