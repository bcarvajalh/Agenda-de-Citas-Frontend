import { useState } from 'react';
import api from '../../api/axios';

interface ProjectFormProps {
  onProjectCreated: () => void;
  onCancel: () => void;
}

const ProjectForm = ({ onProjectCreated, onCancel }: ProjectFormProps) => {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await api.post('/projects', { name });
      setName('');
      onProjectCreated();
    } catch (error) {
      console.error("Error al crear proyecto", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-mini-form">
      <input 
        autoFocus
        className="project-form-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre del proyecto..."
      />
      <div className="project-form-actions">
        <button type="submit" className="btn-save">Crear</button>
        <button type="button" className="btn-cancel" onClick={onCancel}>X</button>
      </div>
    </form>
  );
};

export default ProjectForm;