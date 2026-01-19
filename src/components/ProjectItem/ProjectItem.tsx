interface ProjectItemProps {
  id: string;
  name: string;
  isActive: boolean;
  onClick: () => void;
}

const ProjectItem = ({ id, name, isActive, onClick }: ProjectItemProps) => {
  return (
    <li 
      className={`project-item ${isActive ? 'active-project' : ''}`}
      onClick={onClick}
    >
      <span className="project-icon">{isActive}</span>
      <span className="project-name-text">{name}</span>
    </li>
  );
};

export default ProjectItem;