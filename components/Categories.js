import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import categories from '../constants/categories';
import { colors, fonts, scale } from '../theme';

export default function Categories({ selected, onToggle }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.content}
    >
      {categories.map(({ id, label }) => {
        const isSelected = selected.includes(id);
        return (
          <Pressable
            key={id}
            onPress={() => onToggle(id)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            style={[styles.chip, isSelected && styles.chipSelected]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: scale(17),
    columnGap: scale(10),
  },
  chip: {
    paddingHorizontal: scale(14),
    paddingVertical: scale(9),
    borderRadius: scale(16),
    backgroundColor: colors.highlight1,
  },
  chipSelected: {
    backgroundColor: colors.primary1,
  },
  label: {
    color: colors.primary1,
    fontFamily: fonts.extraBold,
    fontSize: scale(16),
  },
  labelSelected: {
    color: colors.highlight1,
  },
});
