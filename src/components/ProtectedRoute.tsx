import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/LoginContext';

const ProtectedRoute = ({ allowedRole }: { allowedRole?: string }) => {
  const { isAuthenticated, userRole } = useAuth();

  


  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    const defaultPath = userRole === 'MEDICO' ? '/medicos' : '/pacientes';
    return <Navigate to={defaultPath} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;