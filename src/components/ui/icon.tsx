import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// SF Symbols on iOS, Material Symbols on Android and web.
const ICONS = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  categories: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
  cart: { ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' },
  orders: { ios: 'shippingbox.fill', android: 'package_2', web: 'package_2' },
  profile: { ios: 'person.fill', android: 'person', web: 'person' },
  star: { ios: 'star.fill', android: 'star', web: 'star' },
  plus: { ios: 'plus', android: 'add', web: 'add' },
  minus: { ios: 'minus', android: 'remove', web: 'remove' },
  email: { ios: 'envelope.fill', android: 'mail', web: 'mail' },
  error: { ios: 'exclamationmark.triangle.fill', android: 'warning', web: 'warning' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  headphones: { ios: 'headphones', android: 'headphones', web: 'headphones' },
  watch: { ios: 'applewatch', android: 'watch', web: 'watch' },
  camera: { ios: 'camera.fill', android: 'photo_camera', web: 'photo_camera' },
  shirt: { ios: 'tshirt.fill', android: 'apparel', web: 'apparel' },
  bag: { ios: 'bag.fill', android: 'shopping_bag', web: 'shopping_bag' },
  lamp: { ios: 'lamp.desk.fill', android: 'lightbulb', web: 'lightbulb' },
  mug: { ios: 'mug.fill', android: 'local_cafe', web: 'local_cafe' },
  dumbbell: { ios: 'dumbbell.fill', android: 'fitness_center', web: 'fitness_center' },
} satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  themeColor?: ThemeColor;
}

export function Icon({ name, size = 24, themeColor = 'text' }: IconProps) {
  const theme = useTheme();
  return <SymbolView name={ICONS[name]} size={size} tintColor={theme[themeColor]} />;
}
