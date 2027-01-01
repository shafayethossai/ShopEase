import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import type { Order, OrderStatus } from '@/types/order';
import { formatDate, formatItemCount, formatPrice } from '@/utils/format';

const STATUS: Record<OrderStatus, { label: string; color: ThemeColor }> = {
  processing: { label: 'Processing', color: 'textSecondary' },
  shipped: { label: 'Shipped', color: 'primary' },
  delivered: { label: 'Delivered', color: 'success' },
};

export function OrderCard({ order }: { order: Order }) {
  const status = STATUS[order.status];

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.row}>
        <ThemedText type="smallBold">Order {order.id}</ThemedText>
        <ThemedText type="smallBold" themeColor={status.color}>
          {status.label}
        </ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText type="small" themeColor="textSecondary">
          {formatDate(order.placedAt)}, {formatItemCount(order.itemCount)}
        </ThemedText>
        <ThemedText type="smallBold">{formatPrice(order.total)}</ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Radius.medium,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
});
