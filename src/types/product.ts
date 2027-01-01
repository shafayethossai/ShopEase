import type { IconName } from '@/components/ui/icon';

export type CategoryId = 'electronics' | 'fashion' | 'home' | 'sports';

export interface Category {
  id: CategoryId;
  name: string;
  icon: IconName;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: CategoryId;
  price: number;
  rating: number;
  icon: IconName;
  featured: boolean;
}

export interface GetProductRequest {
  id: string;
}

export interface GetProductsResponse {
  products: Product[];
}

export interface GetProductResponse {
  product: Product;
}
