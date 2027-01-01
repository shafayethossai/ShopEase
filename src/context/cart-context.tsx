import { createContext, use, useState, type PropsWithChildren } from 'react';

import type { CartLine } from '@/types/order';
import type { Product } from '@/types/product';
import { getCartTotals } from '@/utils/cart';

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  total: number;
  addProduct: (product: Product) => void;
  /** A quantity of 0 removes the product. */
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: PropsWithChildren) {
  const [lines, setLines] = useState<CartLine[]>([]);

  function addProduct(product: Product) {
    setLines((current) =>
      current.some((line) => line.product.id === product.id)
        ? current.map((line) =>
            line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line
          )
        : [...current, { product, quantity: 1 }]
    );
  }

  function setQuantity(productId: string, quantity: number) {
    setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.product.id !== productId)
        : current.map((line) => (line.product.id === productId ? { ...line, quantity } : line))
    );
  }

  return (
    <CartContext
      value={{
        lines,
        ...getCartTotals(lines),
        addProduct,
        setQuantity,
        clearCart: () => setLines([]),
      }}>
      {children}
    </CartContext>
  );
}

export function useCart(): CartContextValue {
  const value = use(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
