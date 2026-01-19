import { useEffect, useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { TaskService } from '../../services/task.service';
import TaskCard from '../TaskCard/TaskCard';
import api from '../../api/axios';
import TaskModal from '../Modal/ModalTask';
import './Board.css';
import ConfirmModal from '../Modal/ModalConfirm';

interface Tag {
  id: string;
  name: string;
  color: string;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'TODO' | 'WIP' | 'DONE';
  tags: Tag[];
}

interface BoardProps {
  projectId: string | null;
}

const Board = ({ projectId }: BoardProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const fetchTasks = async () => {
    if (!projectId) return;
    try {
      const { data } = await api.get(`/tasks`, {
        params: { projectId: projectId }
      });
      setTasks(data);
    } catch (error) {
      console.error("Error al traer tareas", error);
    }
  };

  const handleSaveTask = async (taskData: any) => {
    try {
      if (selectedTask) {
        await api.put(`/tasks/${selectedTask.id}`, {
          title: taskData.title,
          description: taskData.description,
          tags: taskData.tags,
          status: selectedTask.status
        });
      } else {
        await api.post('/tasks', { ...taskData, projectId });
      }

      setIsTaskModalOpen(false);
      fetchTasks();
    } catch (error) {
      console.error("Error en la petición:", error);
    }
  };

  const handleDeleteTask = (taskId: string) => {
  setTaskToDelete(taskId);
  setIsDeleteModalOpen(true);
};


const handleFinalDelete = async () => { 
  if (!taskToDelete) return;

  try {
    await api.delete(`/tasks/${taskToDelete}`);
    setIsDeleteModalOpen(false);
    setIsTaskModalOpen(false);
    setTaskToDelete(null);
    fetchTasks();
  } catch (error) {
    console.error("Error al eliminar:", error);
  }
};

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const handleOpenCreateModal = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const onDragEnd = async (result: any) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newStatus = destination.droppableId as 'TODO' | 'WIP' | 'DONE';
    const updatedTasks = tasks.map(t => t.id === draggableId ? { ...t, status: newStatus } : t);
    setTasks(updatedTasks);

    try {
      await TaskService.updateStatus(draggableId, newStatus);
    } catch (err) {
      fetchTasks();
    }
  };

  return (
    <div className="board-wrapper">
      <header className="board-top-bar">
        {projectId && (
          <button
            type="button"
            className='task-create-btn'
            onClick={handleOpenCreateModal}
          >
            + Crear tarea
          </button>
        )}
      </header>

      {!projectId ? (
        <div className="no-project-selected">
          <p>Selecciona un proyecto de la lista para ver sus tareas.</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="kanban-grid">
            {(['TODO', 'WIP', 'DONE'] as const).map((columnId) => {
              const columnTasks = tasks.filter(t => t.status === columnId);

              return (
                <Droppable droppableId={columnId} key={columnId}>
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="kanban-column">
                      <h2 className="column-header">
                        {columnId} <span className="task-count">{columnTasks.length}</span>
                      </h2>

                      <div className="task-list">
                        {columnTasks.map((task, index) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            index={index}
                            onClick={() => handleOpenEditModal(task)}
                          />
                        ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              );
            })}
          </div>
        </DragDropContext>
      )}

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        initialData={selectedTask}
        onDelete={handleDeleteTask}
      />

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleFinalDelete}
        title="¿Eliminar tarea?"
        message="Esta acción no se puede deshacer. La tarea se borrará permanentemente de este proyecto."
      />
    </div>
  );
};

export default Board;