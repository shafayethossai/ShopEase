import { router } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductTile } from '@/components/product-tile';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { QueryView } from '@/components/ui/query-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useQuery } from '@/hooks/use-query';
import { getProduct } from '@/services/product-service';
import { formatPrice } from '@/utils/format';

export function ProductScreen({ productId }: { productId: string }) {
  const { lines, addProduct } = useCart();
  const query = useQuery(useCallback(() => getProduct({ id: productId }), [productId]));
  const quantityInCart = lines.find((line) => line.product.id === productId)?.quantity ?? 0;

  return (
    <QueryView query={query}>
      {({ product }) => (
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
          {/* Keeps the content below the see-through iOS header. */}
          <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.content}>
            <ProductTile product={product} iconSize={112} style={styles.tile} />
            <ThemedText type="title" accessibilityRole="header">
              {product.name}
            </ThemedText>
            <View style={styles.row}>
              <ThemedText type="subtitle" themeColor="primary">
                {formatPrice(product.price)}
              </ThemedText>
              <View
                accessible
                accessibilityLabel={`Rated ${product.rating} out of 5`}
                style={styles.rating}>
                <Icon name="star" size={16} themeColor="textSecondary" />
                <ThemedText type="smallBold">{product.rating.toFixed(1)}</ThemedText>
              </View>
            </View>
            <ThemedText themeColor="textSecondary">{product.description}</ThemedText>
          </ScrollView>
          <View style={styles.footer}>
            {quantityInCart > 0 && (
              <Button
                title={`View cart (${quantityInCart} added)`}
                variant="secondary"
                onPress={() => router.dismissTo('/cart')}
              />
            )}
            <Button title="Add to cart" onPress={() => addProduct(product)} />
          </View>
        </SafeAreaView>
      )}
    </QueryView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  content: {
    gap: Spacing.three,
    padding: Spacing.three,
  },
  tile: {
    height: 280,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  footer: {
    gap: Spacing.two,
    padding: Spacing.three,
  },
});
