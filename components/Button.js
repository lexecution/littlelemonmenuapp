import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts, scale } from '../theme';

export default function Button({ title, onPress, disabled = false, variant = 'primary', style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    height: scale(44),
    paddingHorizontal: scale(22),
    borderRadius: scale(8),
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: scale(16),
  },
  primary: {
    backgroundColor: colors.primary1,
  },
  primaryText: {
    color: colors.white,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary1,
  },
  outlineText: {
    color: colors.muted,
  },
  yellow: {
    backgroundColor: colors.primary2,
    borderWidth: 1,
    borderColor: colors.secondary1,
  },
  yellowText: {
    color: colors.black,
    fontSize: scale(18),
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.45,
  },
});
