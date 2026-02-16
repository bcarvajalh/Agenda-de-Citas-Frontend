import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {LoginService} from "../../services/login.service";
import { useAuth } from '../../context/LoginContext';
import Modal from '../../components/Modal/Modal';
import './Login.css';
import { Link } from 'react-router-dom';

export default function Login() {
  const [showModal, setShowModal] = useState(false);
  const [modalError, setModalError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await LoginService.login(email, password);
    if (data.token) {
      login(data.token, data.userId, data.role);
      navigate('/pacientes');
    }
    } catch (err) {
      setModalError("Credenciales incorrectas. Por favor verifica tu email y contraseña.");
      setShowModal(true);
    }
  };

  useEffect(() => {
  if (localStorage.getItem('token')) {
    navigate('/pacientes');
  }
}, []);

  return (
    <div className="login-container">
    <div className="login-card">
      <form onSubmit={handleLogin} className="login-form">
        <h2 className="login-title">Bienvenido</h2>
        
        <input
          type="email"
          placeholder="Correo electrónico"
          className="login-input"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <input
          type="password"
          placeholder="Contraseña"
          className="login-input"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        <button type="submit" className="login-button">
          Iniciar sesión
        </button>
      </form>
      
      <div className="signup-footer">
        ¿No tienes una cuenta?{' '}
        <Link to="/register" className="signup-link">Crear cuenta</Link>
      </div>
    </div>
    <Modal 
        isOpen={showModal}
        title="Información"
        message={modalError}
        onClose={() => setShowModal(false)}
      />
  </div>

  
  );
}