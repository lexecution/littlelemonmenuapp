import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, scale } from '../theme';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Ionicons name="search" size={scale(26)} color={colors.highlight2} />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search dishes"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Search dishes"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: scale(54),
    borderRadius: scale(27),
    backgroundColor: colors.highlight1,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(54),
    height: scale(54),
  },
  input: {
    flex: 1,
    height: '100%',
    paddingRight: scale(16),
    color: colors.highlight2,
    fontFamily: fonts.regular,
    fontSize: scale(18),
  },
});
