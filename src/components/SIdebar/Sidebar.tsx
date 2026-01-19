import { useEffect, useState } from 'react';
import ProjectItem from '../ProjectItem/ProjectItem';
import api from '../../api/axios';
import ModalCreateProject from '../Modal/ModalProjectCreate';
import './Sidebar.css';

interface SidebarProps {
  activeId: string | null;
  onSelectProject: (id: string) => void;
}

const Sidebar = ({ activeId, onSelectProject }: SidebarProps) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectName, setProjectName] = useState('');

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/projects');
      setProjects(data);
    } catch (error) {
      console.error("Error al cargar proyectos", error);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    await api.post('/projects', { name: projectName });

    setProjectName('');
    setIsModalOpen(false);
    fetchProjects();
  };

  useEffect(() => { fetchProjects(); }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <h3 className="sidebar-section-title">Proyectos</h3>

        <ul className="project-list">
          {projects.map(proj => (
            <ProjectItem
              key={proj.id}
              id={proj.id}
              name={proj.name}
              isActive={activeId === proj.id}
              onClick={() => onSelectProject(proj.id)}
            />
          ))}
        </ul>

        <button className="add-project-link" onClick={() => setIsModalOpen(true)}>
          + Añadir proyecto
        </button>

      </div>

      <ModalCreateProject 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Crear nuevo proyecto"
      >
        <form className="modal-form" onSubmit={handleCreate}>
          <input 
            autoFocus
            type="text" 
            placeholder="Nombre del proyecto" 
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <div className="modal-actions">
            <button type="button" className="modal-btn btn-cancel" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" className="modal-btn btn-continue">
              Continuar
            </button>
          </div>
        </form>
      </ModalCreateProject>

      <button className="logout-btn" onClick={() => { localStorage.clear(); window.location.href = '/login'; }}>
        Cerrar sesión
      </button>
    </aside>
  );
};

export default Sidebar;