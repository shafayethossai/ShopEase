import type { GetProductRequest, GetProductResponse, GetProductsResponse } from '@/types/product';

import { MOCK_PRODUCTS } from './mock-data';
import { mockRequest } from './mock-request';

export function getProducts(): Promise<GetProductsResponse> {
  return mockRequest({ products: MOCK_PRODUCTS });
}

export async function getProduct({ id }: GetProductRequest): Promise<GetProductResponse> {
  const product = await mockRequest(MOCK_PRODUCTS.find((item) => item.id === id));
  if (!product) {
    throw new Error('We could not find this product.');
  }
  return { product };
}
