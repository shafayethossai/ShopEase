import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { MaxFormWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface AuthFormLayoutProps extends PropsWithChildren {
  title: string;
  subtitle: string;
}

export function AuthFormLayout({ title, subtitle, children }: AuthFormLayoutProps) {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
          <View style={[styles.logo, { backgroundColor: theme.primary }]}>
            <Icon name="bag" size={32} themeColor="onPrimary" />
          </View>
          <View style={styles.heading}>
            <ThemedText type="title" accessibilityRole="header">
              {title}
            </ThemedText>
            <ThemedText themeColor="textSecondary">{subtitle}</ThemedText>
          </View>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: MaxFormWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  logo: {
    alignSelf: 'flex-start',
    padding: Spacing.three,
    borderRadius: Radius.large,
  },
  heading: {
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
});
