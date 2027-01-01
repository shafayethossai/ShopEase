import { Stack } from 'expo-router';

import { CartProvider } from '@/context/cart-context';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function AppLayout() {
  // The cart lives inside the logged-in area, so logging out clears it.
  return (
    <CartProvider>
      <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="product/[id]" options={{ title: 'Product details' }} />
      </Stack>
    </CartProvider>
  );
}
