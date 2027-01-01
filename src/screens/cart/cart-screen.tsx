import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { StateMessage } from '@/components/ui/state-message';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { useCart } from '@/context/cart-context';
import { placeOrder } from '@/services/order-service';
import { formatItemCount, formatPrice } from '@/utils/format';

import { CartLineRow } from './cart-line-row';

export function CartScreen() {
  const { user } = useAuth();
  const { lines, itemCount, total, setQuantity, clearCart } = useCart();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [error, setError] = useState<string>();

  async function handleCheckout() {
    if (!user) return;
    setError(undefined);
    setIsPlacingOrder(true);
    try {
      await placeOrder({ userId: user.id, lines });
      clearCart();
      router.navigate('/orders');
    } catch {
      setError('We could not place your order. Try again.');
    }
    setIsPlacingOrder(false);
  }

  if (lines.length === 0) {
    return (
      <ThemedView style={styles.screen}>
        <StateMessage
          icon="cart"
          title="Your cart is empty"
          message="Products you add will show up here."
          action={{ title: 'Browse products', onPress: () => router.navigate('/categories') }}
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.screen}>
      <FlatList
        data={lines}
        keyExtractor={(line) => line.product.id}
        renderItem={({ item }) => (
          <CartLineRow
            line={item}
            onChangeQuantity={(quantity) => setQuantity(item.product.id, quantity)}
            disabled={isPlacingOrder}
          />
        )}
        contentContainerStyle={styles.list}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <ThemedText themeColor="textSecondary">Total ({formatItemCount(itemCount)})</ThemedText>
          <ThemedText type="subtitle">{formatPrice(total)}</ThemedText>
        </View>
        {error && <ThemedText themeColor="danger">{error}</ThemedText>}
        <Button title="Place order" onPress={handleCheckout} isLoading={isPlacingOrder} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
  },
  footer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
