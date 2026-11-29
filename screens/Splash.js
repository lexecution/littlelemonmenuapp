import { Image, StyleSheet, View } from 'react-native';
import { colors, scale } from '../theme';

const logo = require('../assets/images/logo.png');

export default function Splash() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="contain" accessibilityLabel="Little Lemon" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  logo: {
    width: scale(220),
    height: scale(48),
  },
});
