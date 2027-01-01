import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Product } from '@/types/product';

import { Icon } from './ui/icon';

interface ProductTileProps {
  product: Product;
  iconSize: number;
  style?: StyleProp<ViewStyle>;
}

/** Stands in for the product photo until the API provides image URLs. */
export function ProductTile({ product, iconSize, style }: ProductTileProps) {
  const theme = useTheme();

  return (
    <View style={[styles.tile, { backgroundColor: theme.primarySoft }, style]}>
      <Icon name={product.icon} size={iconSize} themeColor="primary" />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.medium,
  },
});
