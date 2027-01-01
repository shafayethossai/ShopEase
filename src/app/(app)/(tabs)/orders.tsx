import { useAuth } from '@/context/auth-context';
import { OrdersScreen } from '@/screens/orders/orders-screen';

export default function OrdersRoute() {
  const { user } = useAuth();
  return user && <OrdersScreen userId={user.id} />;
}
