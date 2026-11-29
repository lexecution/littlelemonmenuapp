import { Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const colors = {
  primary1: '#495E57',
  primary2: '#F4CE14',
  secondary1: '#EE9972',
  secondary2: '#FBDABB',
  highlight1: '#EDEFEE',
  highlight2: '#333333',
  white: '#FFFFFF',
  black: '#000000',
  border: '#C5C8D6',
  muted: '#7C7F93',
  divider: '#E3E6E5',
  error: '#B3261E',
};

export const fonts = {
  regular: 'Karla-Regular',
  medium: 'Karla-Medium',
  bold: 'Karla-Bold',
  extraBold: 'Karla-ExtraBold',
  displayRegular: 'MarkaziText-Regular',
  displayMedium: 'MarkaziText-Medium',
};

export const fontFiles = {
  [fonts.regular]: require('./assets/fonts/Karla-Regular.ttf'),
  [fonts.medium]: require('./assets/fonts/Karla-Medium.ttf'),
  [fonts.bold]: require('./assets/fonts/Karla-Bold.ttf'),
  [fonts.extraBold]: require('./assets/fonts/Karla-ExtraBold.ttf'),
  [fonts.displayRegular]: require('./assets/fonts/MarkaziText-Regular.ttf'),
  [fonts.displayMedium]: require('./assets/fonts/MarkaziText-Medium.ttf'),
  ...Ionicons.font,
};

const DESIGN_WIDTH = 428;
const screenWidth = Dimensions.get('window').width;

export const scale = (size) => (Math.min(screenWidth, DESIGN_WIDTH) / DESIGN_WIDTH) * size;
