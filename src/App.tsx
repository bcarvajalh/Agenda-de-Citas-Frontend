import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/register/register';
import Login from './pages/login/login';
import { AuthProvider } from './context/LoginContext';
import Pacientes from './pages/pacientes/pacientes';
import ProtectedRoute from './components/ProtectedRoute';
import Doctores from './pages/doctores/doctores';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />

          <Route element={<ProtectedRoute allowedRole="PACIENTE" />}>
            <Route path="/pacientes" element={<Pacientes />} />
          </Route>

          <Route element={<ProtectedRoute allowedRole="MEDICO" />}>
            <Route path="/medicos" element={<Doctores />} />
          </Route>
          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;