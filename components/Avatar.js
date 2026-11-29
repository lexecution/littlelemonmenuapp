import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

export default function Avatar({ uri, firstName, lastName, size }) {
  const dimensions = { width: size, height: size, borderRadius: size / 2 };

  if (uri) {
    return <Image source={{ uri }} style={dimensions} resizeMode="cover" />;
  }

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <View style={[styles.placeholder, dimensions]}>
      <Text style={[styles.initials, { fontSize: size * 0.4 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary1,
  },
  initials: {
    color: colors.primary2,
    fontFamily: fonts.bold,
  },
});
