import type {
  GetOrdersRequest,
  GetOrdersResponse,
  Order,
  PlaceOrderRequest,
  PlaceOrderResponse,
} from '@/types/order';
import { getCartTotals } from '@/utils/cart';

import { MOCK_ORDERS } from './mock-data';
import { mockRequest } from './mock-request';

/** Orders placed since the app started, by user, newest first. */
const placedOrders = new Map<string, Order[]>();
let nextOrderNumber = 1003;

export function getOrders({ userId }: GetOrdersRequest): Promise<GetOrdersResponse> {
  return mockRequest({ orders: [...(placedOrders.get(userId) ?? []), ...MOCK_ORDERS] });
}

export async function placeOrder({
  userId,
  lines,
}: PlaceOrderRequest): Promise<PlaceOrderResponse> {
  const order: Order = {
    id: `SE-${nextOrderNumber++}`,
    placedAt: new Date().toISOString(),
    status: 'processing',
    ...getCartTotals(lines),
  };
  placedOrders.set(userId, [order, ...(placedOrders.get(userId) ?? [])]);
  return mockRequest({ order });
}
