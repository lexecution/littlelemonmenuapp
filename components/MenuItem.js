import { Image, StyleSheet, Text, View } from 'react-native';
import menuImages from '../constants/menuImages';
import { colors, fonts, scale } from '../theme';

export default function MenuItem({ item }) {
  const image = menuImages[item.image];

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>{`$${Number(item.price).toFixed(2)}`}</Text>
      </View>
      {image && <Image source={image} style={styles.image} resizeMode="cover" accessibilityLabel={item.name} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scale(20),
    paddingHorizontal: scale(17),
  },
  info: {
    flex: 1,
    marginRight: scale(16),
  },
  name: {
    marginBottom: scale(8),
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(22),
  },
  description: {
    color: colors.primary1,
    fontFamily: fonts.regular,
    fontSize: scale(16),
    lineHeight: scale(20),
  },
  price: {
    marginTop: scale(10),
    color: colors.primary1,
    fontFamily: fonts.medium,
    fontSize: scale(16),
    lineHeight: scale(20),
  },
  image: {
    width: scale(83),
    height: scale(83),
  },
});
