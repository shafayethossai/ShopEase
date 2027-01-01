import { ProductGrid } from '@/components/product-grid';
import { QueryView } from '@/components/ui/query-view';
import { StateMessage } from '@/components/ui/state-message';
import { useAuth } from '@/context/auth-context';
import { useQuery } from '@/hooks/use-query';
import { getProducts } from '@/services/product-service';

import { HomeHeader } from './home-header';

export function HomeScreen() {
  const { user } = useAuth();
  const query = useQuery(getProducts);

  return (
    <QueryView query={query}>
      {({ products }) => (
        <ProductGrid
          products={products.filter((product) => product.featured)}
          header={<HomeHeader userName={user?.name ?? 'there'} />}
          empty={
            <StateMessage
              icon="bag"
              title="Nothing featured yet"
              message="Check back soon for new products."
            />
          }
          isRefreshing={query.isRefreshing}
          onRefresh={query.refresh}
        />
      )}
    </QueryView>
  );
}
