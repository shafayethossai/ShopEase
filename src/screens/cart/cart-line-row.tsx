import { StyleSheet, View } from 'react-native';

import { ProductTile } from '@/components/product-tile';
import { ThemedText } from '@/components/themed-text';
import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { Spacing } from '@/constants/theme';
import type { CartLine } from '@/types/order';
import { formatPrice } from '@/utils/format';

interface CartLineRowProps {
  line: CartLine;
  onChangeQuantity: (quantity: number) => void;
  disabled: boolean;
}

export function CartLineRow({ line, onChangeQuantity, disabled }: CartLineRowProps) {
  const { product, quantity } = line;

  return (
    <View style={styles.row}>
      <ProductTile product={product} iconSize={32} style={styles.tile} />
      <View style={styles.details}>
        <ThemedText type="small" numberOfLines={2}>
          {product.name}
        </ThemedText>
        <ThemedText type="smallBold">{formatPrice(product.price * quantity)}</ThemedText>
      </View>
      <QuantityStepper
        label={product.name}
        quantity={quantity}
        onChange={onChangeQuantity}
        disabled={disabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  tile: {
    width: 72,
    height: 72,
  },
  details: {
    flex: 1,
    gap: Spacing.one,
  },
});
