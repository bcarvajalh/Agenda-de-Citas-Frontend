import { Draggable } from '@hello-pangea/dnd';
import './TaskCard.css';
import TagPill from '../Tags/Tags';

interface Tag {
  id: string;
  name: string;
  color: string;
}

interface TaskCardProps {
  task: { 
    id: string; 
    title: string; 
    status: string; 
    description?: string;
    tags: Tag[];
  };
  index: number;
  onClick?: () => void;
}

const TaskCard = ({ task, index, onClick }: TaskCardProps) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card-container ${task.status.toLowerCase()}`}
          onClick={onClick}
          style={{ 
            ...provided.draggableProps.style, 
            cursor: 'pointer'
          }}
        >
          

          <p className="task-title">{task.title}</p>

          <div className="task-metadata">
            <span className="task-id">TIS-{task.id.slice(-3).toUpperCase()}</span>
            <div className="task-user-avatar">👤</div>
          </div>

          <div className="task-card-tags">
            {task.tags && task.tags.length > 0 && (
              <div className="task-card-tags-container">
                {task.tags.map((tag) => (
                  <TagPill key={tag.id} name={tag.name} color={tag.color} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;