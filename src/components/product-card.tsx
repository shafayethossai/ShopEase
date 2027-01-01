import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Spacing } from '@/constants/theme';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/format';

import { ProductTile } from './product-tile';
import { ThemedText } from './themed-text';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
      <Pressable
        accessibilityLabel={`${product.name}, ${formatPrice(product.price)}`}
        style={styles.card}>
        <ProductTile product={product} iconSize={48} style={styles.tile} />
        <ThemedText type="small" numberOfLines={2}>
          {product.name}
        </ThemedText>
        <ThemedText type="smallBold">{formatPrice(product.price)}</ThemedText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: Spacing.one,
  },
  tile: {
    height: 140,
    marginBottom: Spacing.one,
  },
});
