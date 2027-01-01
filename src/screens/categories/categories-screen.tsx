import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProductGrid } from '@/components/product-grid';
import { QueryView } from '@/components/ui/query-view';
import { StateMessage } from '@/components/ui/state-message';
import { TextField } from '@/components/ui/text-field';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useQuery } from '@/hooks/use-query';
import { getProducts } from '@/services/product-service';
import type { CategoryId } from '@/types/product';

import { CategoryFilter } from './category-filter';

interface CategoriesScreenProps {
  /** Undefined means all categories. */
  category: CategoryId | undefined;
}

export function CategoriesScreen({ category }: CategoriesScreenProps) {
  const query = useQuery(getProducts);
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();

  return (
    <QueryView query={query}>
      {({ products }) => (
        <>
          <View style={styles.filters}>
            <TextField
              label="Search products"
              placeholder="Try “watch”"
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
              returnKeyType="search"
            />
            <CategoryFilter
              selected={category}
              onSelect={(next) => router.setParams({ category: next })}
            />
          </View>
          <ProductGrid
            products={products.filter(
              (product) =>
                (!category || product.categoryId === category) &&
                product.name.toLowerCase().includes(searchTerm)
            )}
            empty={
              <StateMessage
                icon="search"
                title="No products found"
                message="Try another search or category."
              />
            }
            isRefreshing={query.isRefreshing}
            onRefresh={query.refresh}
          />
        </>
      )}
    </QueryView>
  );
}

const styles = StyleSheet.create({
  filters: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
  },
});
