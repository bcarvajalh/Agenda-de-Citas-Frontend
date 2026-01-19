import { useEffect, useState } from 'react';
import api from '../../api/axios';
import './AdminUsers.css';

interface User {
  id: string;
  email: string;
  role: string;
}

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/users/users');
        setUsers(data);
      } catch (error) {
        console.error("Error cargando usuarios", error);
      }
    };
    fetchUsers();
  }, []);

  const deleteUser = async (id: string) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      try {
        await api.delete(`/users/users/${id}`);
        setUsers(users.filter(u => u.id !== id));
      } catch (err) {
        alert("Error al eliminar");
      }
    }
  };

  return (
    <div className="admin-page-container">
      <div className="table-wrapper">
        <table className="custom-admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th className="action-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td className="action-cell">
                  <button 
                    className="btn-icon delete-btn" 
                    onClick={() => deleteUser(user.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
      </div>
      <br/>
      <button className="logout-button" onClick={() => { localStorage.clear(); window.location.href = '/login'; }}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default AdminUsers;