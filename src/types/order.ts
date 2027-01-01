import type { Product } from './product';

export interface CartLine {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'processing' | 'shipped' | 'delivered';

export interface Order {
  id: string;
  /** ISO 8601 date. */
  placedAt: string;
  status: OrderStatus;
  itemCount: number;
  total: number;
}

export interface GetOrdersRequest {
  userId: string;
}

export interface GetOrdersResponse {
  orders: Order[];
}

export interface PlaceOrderRequest {
  userId: string;
  lines: CartLine[];
}

export interface PlaceOrderResponse {
  order: Order;
}
