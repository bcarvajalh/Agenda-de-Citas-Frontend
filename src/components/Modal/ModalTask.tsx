import React, { useState, useEffect } from 'react';
import './ModalTask.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: any) => void;
  initialData?: any;
  onDelete: (taskId: string) => void;
}

const TaskModal = ({ isOpen, onClose, onSave, onDelete, initialData }: TaskModalProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<{ name: string, color: string }[]>([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title || '');
        setDescription(initialData.description || '');
        setTags(initialData.tags || []);
      } else {
        setTitle('');
        setDescription('');
        setTags([]);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      setTags([...tags, { name: tagInput.trim(), color: '#c7c9ca' }]);
      setTagInput('');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-nav">
          <button className="close-btn" onClick={onClose}>
            ✕ Cerrar
          </button>
        </div>

        <div className="modal-body">
          <input
            type="text"
            className="title-input"
            placeholder="Nueva tarea"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />

          <div className="properties-container">
            <div className="prop-row">
              <span className="prop-label">Estado</span>
              <div className="prop-value-static">{initialData?.status || 'TO DO'}</div>
            </div>

            <div className="prop-row">
              <span className="prop-label">Etiquetas</span>
              <div className="prop-value-tags">
                {tags.map((tag, index) => (
                  <span key={index} className="tag" style={{ backgroundColor: tag.color }}>
                    {tag.name}
                  </span>
                ))}
                <input
                  type="text"
                  className="tag-input"
                  placeholder="Agregar etiqueta..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                />
              </div>
            </div>
          </div>

          <hr className="divider" />

          <textarea
            className="description-area"
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="footer">
          {initialData && (
            <button
              className="delete-btn"
              onClick={() => onDelete(initialData.id)}
            >
              Eliminar
            </button>
          )}
          <button className="save-btn" onClick={() => onSave({ title, description, tags })}>
            {initialData ? 'Actualizar Tarea' : 'Guardar Tarea'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;