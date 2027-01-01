import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import type { Query } from '@/hooks/use-query';
import { useTheme } from '@/hooks/use-theme';

import { StateMessage } from './state-message';

interface QueryViewProps<T> {
  query: Query<T>;
  children: (data: T) => ReactNode;
}

/** Shows the loading and error states of a query, then its data. */
export function QueryView<T>({ query, children }: QueryViewProps<T>) {
  const theme = useTheme();
  const { data, error, isRefreshing, refresh } = query;

  let content: ReactNode;
  if (data !== undefined) {
    content = children(data);
  } else if (error && !isRefreshing) {
    content = (
      <StateMessage
        icon="error"
        title="Something went wrong"
        message={error}
        action={{ title: 'Try again', onPress: refresh }}
      />
    );
  } else {
    content = (
      <ActivityIndicator
        accessibilityLabel="Loading"
        size="large"
        color={theme.primary}
        style={styles.fill}
      />
    );
  }

  return <ThemedView style={styles.fill}>{content}</ThemedView>;
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
