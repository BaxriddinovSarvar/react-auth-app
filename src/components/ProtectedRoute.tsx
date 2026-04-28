import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  allowedRoles?: ('admin' | 'user')[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Sahifa yuklanmoqda...</div>; // Yuklanish holati
  }

  if (!user) {
    // Agar kirmagan bo'lsa, loginga yuborish
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Agar ruxsati yo'q sahifaga kirmoqchi bo'lsa
    return <Navigate to="/" replace />;
  }

  // Ruxsat bo'lsa, ichki komponentlarni ko'rsatish
  return <Outlet />;
};

export default ProtectedRoute;