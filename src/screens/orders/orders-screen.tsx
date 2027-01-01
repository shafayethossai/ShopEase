import { router } from 'expo-router';
import { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { QueryView } from '@/components/ui/query-view';
import { StateMessage } from '@/components/ui/state-message';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useQuery } from '@/hooks/use-query';
import { getOrders } from '@/services/order-service';

import { OrderCard } from './order-card';

export function OrdersScreen({ userId }: { userId: string }) {
  const query = useQuery(useCallback(() => getOrders({ userId }), [userId]));

  return (
    <QueryView query={query}>
      {({ orders }) => (
        <FlatList
          data={orders}
          keyExtractor={(order) => order.id}
          renderItem={({ item }) => <OrderCard order={item} />}
          ListEmptyComponent={
            <StateMessage
              icon="orders"
              title="No orders yet"
              message="Your orders will show up here."
              action={{ title: 'Browse products', onPress: () => router.navigate('/categories') }}
            />
          }
          refreshing={query.isRefreshing}
          onRefresh={query.refresh}
          contentContainerStyle={styles.list}
        />
      )}
    </QueryView>
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
  },
});
