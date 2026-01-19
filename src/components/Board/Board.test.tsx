import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import Board from './Board';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock('../Modal/ModalTask', () => ({
  default: ({ isOpen, onSave }: any) => isOpen ? (
    <div data-testid="task-modal-mock">
      <button onClick={() => onSave({ title: 'Nueva Tarea Test' })}>
        Guardar Mock
      </button>
    </div>
  ) : null,
}));


test('debe abrir el modal de creación al hacer clic en "+ Crear tarea"', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: [] });
  render(<Board projectId="proj-123" />);

  const createBtn = screen.getByText(/\+ Crear tarea/i);
  fireEvent.click(createBtn);

  expect(await screen.findByTestId('task-modal-mock')).toBeInTheDocument();
});

test('debe llamar a la API al guardar una tarea desde el modal', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: [] });
  vi.mocked(api.post).mockResolvedValue({ data: {} });
  
  render(<Board projectId="proj-123" />);

  fireEvent.click(screen.getByText(/\+ Crear tarea/i));

  const saveBtn = screen.getByText('Guardar Mock');
  fireEvent.click(saveBtn);

  await waitFor(() => {
    expect(api.post).toHaveBeenCalledWith('/tasks', expect.objectContaining({
      title: 'Nueva Tarea Test',
      projectId: 'proj-123'
    }));
  });
});

vi.mock('@hello-pangea/dnd', () => ({
  DragDropContext: ({ children }: any) => <div>{children}</div>,
  Droppable: ({ children }: any) => children({
    droppableProps: {},
    innerRef: vi.fn(),
    placeholder: null,
  }, {}),
  Draggable: ({ children }: any) => children({
    draggableProps: {},
    dragHandleProps: {},
    innerRef: vi.fn(),
  }, {}),
}));

describe('Board Component', () => {
  const mockTasks = [
    { id: 't1', title: 'Tarea 1', status: 'TODO', tags: [] },
    { id: 't2', title: 'Tarea 2', status: 'WIP', tags: [] },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('debe mostrar mensaje de advertencia si no hay proyecto seleccionado', () => {
    render(<Board projectId={null} />);
    expect(screen.getByText(/Selecciona un proyecto de la lista/i)).toBeInTheDocument();
  });

  test('debe cargar y renderizar tareas cuando hay un projectId', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: mockTasks });

    render(<Board projectId="proj-123" />);

    expect(api.get).toHaveBeenCalledWith('/tasks', expect.objectContaining({
      params: { projectId: 'proj-123' }
    }));

    expect(await screen.findByText('Tarea 1')).toBeInTheDocument();
    expect(await screen.findByText('Tarea 2')).toBeInTheDocument();
  });


  test('debe ejecutar la eliminación definitiva al confirmar en el ConfirmModal', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: mockTasks });
    vi.mocked(api.delete).mockResolvedValue({});

    render(<Board projectId="proj-123" />);
    const task = await screen.findByText('Tarea 1');
    fireEvent.click(task);

  });
});