import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { CATEGORIES } from '@/constants/categories';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { CategoryId } from '@/types/product';

interface CategoryFilterProps {
  /** Undefined means all categories. */
  selected: CategoryId | undefined;
  onSelect: (category: CategoryId | undefined) => void;
}

const OPTIONS: { id: CategoryId | undefined; name: string }[] = [
  { id: undefined, name: 'All' },
  ...CATEGORIES,
];

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const theme = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}>
      {OPTIONS.map((option) => {
        const isSelected = option.id === selected;
        return (
          <Pressable
            key={option.name}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(option.id)}
            style={[
              styles.chip,
              { backgroundColor: isSelected ? theme.primary : theme.backgroundElement },
            ]}>
            <ThemedText type="smallBold" themeColor={isSelected ? 'onPrimary' : 'text'}>
              {option.name}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  content: {
    gap: Spacing.two,
  },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.full,
  },
});
