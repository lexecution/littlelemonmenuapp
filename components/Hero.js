import { Image, StyleSheet, Text, View } from 'react-native';
import SearchBar from './SearchBar';
import { colors, fonts, scale } from '../theme';

const heroImage = require('../assets/images/hero.png');

export default function Hero({ showSearch = false, query = '', onChangeQuery }) {
  return (
    <View style={[styles.container, showSearch ? styles.containerWithSearch : styles.containerPlain]}>
      <Text style={styles.title}>Little Lemon</Text>
      <View style={styles.row}>
        <View style={styles.textColumn}>
          <Text style={styles.subtitle}>Chicago</Text>
          <Text style={styles.description}>
            We are a family owned Mediterranean restaurant, focused on traditional recipes served with a
            modern twist.
          </Text>
        </View>
        <Image source={heroImage} style={styles.image} resizeMode="cover" />
      </View>
      {showSearch && (
        <View style={styles.search}>
          <SearchBar value={query} onChangeText={onChangeQuery} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(17),
    paddingTop: scale(4),
    backgroundColor: colors.primary1,
  },
  containerWithSearch: {
    paddingBottom: scale(16),
  },
  containerPlain: {
    paddingBottom: scale(30),
  },
  title: {
    color: colors.primary2,
    fontFamily: fonts.displayMedium,
    fontSize: scale(64),
    lineHeight: scale(72),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  textColumn: {
    flex: 1,
    marginRight: scale(12),
  },
  subtitle: {
    color: colors.white,
    fontFamily: fonts.displayRegular,
    fontSize: scale(40),
    lineHeight: scale(44),
  },
  description: {
    marginTop: scale(18),
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: scale(18),
    lineHeight: scale(24),
  },
  image: {
    width: scale(146),
    height: scale(151),
    marginTop: scale(14),
    borderRadius: scale(16),
  },
  search: {
    marginTop: scale(18),
    marginLeft: scale(11),
  },
});
