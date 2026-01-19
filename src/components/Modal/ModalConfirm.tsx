import './ModalConfirm.css';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: ConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay" onClick={onClose}>
      <div className="confirm-content" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="confirm-actions">
          <button className="cancel-btn-modal" onClick={onClose}>Cancelar</button>
          <button className="danger-btn-modal" onClick={onConfirm}>Eliminar permanentemente</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;