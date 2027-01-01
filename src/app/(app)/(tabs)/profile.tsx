import { useAuth } from '@/context/auth-context';
import { ProfileScreen } from '@/screens/profile/profile-screen';

export default function ProfileRoute() {
  const { user, logout } = useAuth();
  return user && <ProfileScreen user={user} onLogout={logout} />;
}
