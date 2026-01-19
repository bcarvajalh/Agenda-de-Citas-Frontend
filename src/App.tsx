import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/register/register';
import Login from './pages/login/login';
import { AuthProvider } from './context/LoginContext';
import Dashboard from './pages/dashboard/dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminUsers from './pages/AdminUsers/AdminUsers';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />

          <Route element={<ProtectedRoute allowedRole="USER" />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRole="ADMIN" />}>
            <Route path="/admin" element={<AdminUsers />} />
          </Route>
          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;