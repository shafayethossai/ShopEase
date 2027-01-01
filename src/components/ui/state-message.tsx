import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Button } from './button';
import { Icon, type IconName } from './icon';

interface StateMessageProps {
  icon: IconName;
  title: string;
  message: string;
  action?: { title: string; onPress: () => void };
}

/** Centered message for empty, error and confirmation states. */
export function StateMessage({ icon, title, message, action }: StateMessageProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.icon, { backgroundColor: theme.primarySoft }]}>
        <Icon name={icon} size={32} themeColor="primary" />
      </View>
      <ThemedText type="subtitle" style={styles.text}>
        {title}
      </ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.text}>
        {message}
      </ThemedText>
      {action && <Button title={action.title} onPress={action.onPress} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  icon: {
    padding: Spacing.three,
    borderRadius: Radius.full,
  },
  text: {
    textAlign: 'center',
  },
});
