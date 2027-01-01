import type { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { MaxContentWidth, Spacing } from '@/constants/theme';
import type { Product } from '@/types/product';

import { ProductCard } from './product-card';

interface ProductGridProps {
  products: Product[];
  header?: ReactElement;
  empty: ReactElement;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function ProductGrid({
  products,
  header,
  empty,
  isRefreshing,
  onRefresh,
}: ProductGridProps) {
  return (
    <FlatList
      data={products}
      keyExtractor={(product) => product.id}
      renderItem={({ item }) => (
        <View style={styles.cell}>
          <ProductCard product={item} />
        </View>
      )}
      numColumns={2}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.two,
  },
  cell: {
    // Half the row, so a single product in the last row does not stretch.
    width: '50%',
    padding: Spacing.two,
  },
});
