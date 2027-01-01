import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { MaxFormWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { User } from '@/types/auth';

interface ProfileScreenProps {
  user: User;
  onLogout: () => void;
}

export function ProfileScreen({ user, onLogout }: ProfileScreenProps) {
  const theme = useTheme();

  return (
    <ThemedView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
          <ThemedText type="title" themeColor="onPrimary">
            {user.name.charAt(0).toUpperCase()}
          </ThemedText>
        </View>
        <View style={styles.identity}>
          <ThemedText type="subtitle" style={styles.centered}>
            {user.name}
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.centered}>
            {user.email}
          </ThemedText>
        </View>
        <Button title="My orders" onPress={() => router.navigate('/orders')} />
        <Button title="Log out" variant="secondary" onPress={onLogout} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: MaxFormWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  avatar: {
    width: 88,
    height: 88,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
  },
  identity: {
    marginBottom: Spacing.three,
  },
  centered: {
    textAlign: 'center',
  },
});
