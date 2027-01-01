import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { CATEGORIES } from '@/constants/categories';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function HomeHeader({ userName }: { userName: string }) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View>
        <ThemedText type="title" accessibilityRole="header">
          Hi, {userName}
        </ThemedText>
        <ThemedText themeColor="textSecondary">What are you looking for today?</ThemedText>
      </View>

      <View style={styles.categories}>
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={{ pathname: '/categories', params: { category: category.id } }}
            asChild>
            <Pressable accessibilityLabel={category.name} style={styles.category}>
              <View style={[styles.categoryIcon, { backgroundColor: theme.backgroundElement }]}>
                <Icon name={category.icon} />
              </View>
              <ThemedText type="small" numberOfLines={1}>
                {category.name}
              </ThemedText>
            </Pressable>
          </Link>
        ))}
      </View>

      <ThemedText type="subtitle" accessibilityRole="header">
        Featured
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.four,
    paddingHorizontal: Spacing.two,
    paddingTop: Spacing.two,
  },
  categories: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  category: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.one,
  },
  categoryIcon: {
    padding: Spacing.three,
    borderRadius: Radius.full,
  },
});
