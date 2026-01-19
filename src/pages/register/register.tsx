import { useState } from 'react';
import { LoginService } from '../../services/login.service';
import './Register.css'
import { Link } from 'react-router-dom';
import Modal from '../../components/Modal/Modal';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalError, setModalError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await LoginService.register(email, password);
      setModalError("Usuario creado con éxito ¡Ahora puedes iniciar sesión!");
      setShowModal(true);
    } catch (error) {
      setModalError("Error al crear el usuario. Intenta nuevamente.");
      setShowModal(true);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <form onSubmit={handleSubmit} className="login-form">
          <h2 className="login-title">Crea una Cuenta</h2>
          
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
            Crear Cuenta
          </button>
        </form>
        
        <div className="signup-footer">
          <span>¿Ya tienes una cuenta? </span>
          <Link to="/login" className="signup-link">Inicia sesión</Link>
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