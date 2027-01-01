import type { CartLine } from '@/types/order';

export function getCartTotals(lines: CartLine[]): { itemCount: number; total: number } {
  return {
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
  };
}
