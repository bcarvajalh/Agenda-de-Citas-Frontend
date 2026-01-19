import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import TaskCard from './TaskCard';

// 1. Mock de Draggable para evitar errores de contexto de Drag & Drop
vi.mock('@hello-pangea/dnd', () => ({
  Draggable: ({ children }: any) => children({
    draggableProps: { style: {} },
    dragHandleProps: {},
    innerRef: vi.fn(),
  }, {}),
}));

describe('TaskCard Component', () => {
  const mockTask = {
    id: 'task-12345',
    title: 'Prueba de Tarea',
    status: 'TODO',
    description: 'Una descripción breve',
    tags: [
      { id: 'tag1', name: 'Frontend', color: '#ff0000' },
      { id: 'tag2', name: 'Urgente', color: '#00ff00' },
    ],
  };

  test('debe renderizar el título de la tarea y el ID formateado', () => {
    render(<TaskCard task={mockTask} index={0} />);

    // Verificar título
    expect(screen.getByText('Prueba de Tarea')).toBeInTheDocument();
    
    // Verificar que el ID se formatea (toma los últimos 3 caracteres en mayúsculas)
    // task-12345 -> TIS-345
    expect(screen.getByText(/TIS-345/i)).toBeInTheDocument();
  });

  test('debe renderizar los tags correctamente', () => {
    render(<TaskCard task={mockTask} index={0} />);

    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Urgente')).toBeInTheDocument();
  });

  test('debe llamar a onClick cuando se hace clic en la tarjeta', () => {
    const onClickMock = vi.fn();
    render(<TaskCard task={mockTask} index={0} onClick={onClickMock} />);

    const card = screen.getByText('Prueba de Tarea').closest('div');
    if (card) fireEvent.click(card);

    expect(onClickMock).toHaveBeenCalledTimes(1);
  });
});