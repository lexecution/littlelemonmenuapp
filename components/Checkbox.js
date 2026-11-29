import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, scale } from '../theme';

export default function Checkbox({ label, checked, onToggle }) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      style={styles.row}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Ionicons name="checkmark" size={scale(16)} color={colors.white} />}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(22),
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(20),
    height: scale(20),
    borderWidth: 2,
    borderColor: colors.primary1,
    borderRadius: scale(4),
  },
  boxChecked: {
    backgroundColor: colors.primary1,
  },
  label: {
    marginLeft: scale(14),
    color: colors.highlight2,
    fontFamily: fonts.regular,
    fontSize: scale(15),
  },
});
