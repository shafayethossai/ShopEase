import { useLocalSearchParams } from 'expo-router';

import { CATEGORIES } from '@/constants/categories';
import { CategoriesScreen } from '@/screens/categories/categories-screen';

export default function CategoriesRoute() {
  const params = useLocalSearchParams<{ category?: string }>();
  // An unknown category in the URL falls back to all categories.
  const category = CATEGORIES.find(({ id }) => id === params.category)?.id;

  return <CategoriesScreen category={category} />;
}
