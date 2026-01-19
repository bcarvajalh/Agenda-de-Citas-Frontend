import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import Sidebar from './Sidebar';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock('../ProjectItem/ProjectItem', () => ({
  default: ({ name, onClick, isActive }: any) => (
    <li 
      onClick={onClick} 
      data-testid="project-item"
      style={{ color: isActive ? 'red' : 'black' }}
    >
      {name}
    </li>
  ),
}));

describe('Sidebar Component', () => {
  const mockProjects = [
    { id: 'p1', name: 'Proyecto Alfa' },
    { id: 'p2', name: 'Proyecto Beta' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.get).mockResolvedValue({ data: mockProjects });
  });

  test('debe cargar y listar los proyectos al montar el componente', async () => {
    render(<Sidebar activeId={null} onSelectProject={vi.fn()} />);

    expect(api.get).toHaveBeenCalledWith('/projects');
    
    expect(await screen.findByText('Proyecto Alfa')).toBeInTheDocument();
    expect(await screen.findByText('Proyecto Beta')).toBeInTheDocument();
  });

  test('debe llamar a onSelectProject cuando se hace clic en un proyecto', async () => {
    const onSelectMock = vi.fn();
    render(<Sidebar activeId={null} onSelectProject={onSelectMock} />);

    const projectItem = await screen.findByText('Proyecto Alfa');
    fireEvent.click(projectItem);

    expect(onSelectMock).toHaveBeenCalledWith('p1');
  });

  test('debe abrir el modal y permitir crear un nuevo proyecto', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { id: 'p3', name: 'Nuevo Proyecto' } });
    
    render(<Sidebar activeId={null} onSelectProject={vi.fn()} />);

    const addBtn = screen.getByText(/\+ Añadir proyecto/i);
    fireEvent.click(addBtn);

    const input = screen.getByPlaceholderText(/Nombre del proyecto/i);
    fireEvent.change(input, { target: { value: 'Proyecto Nuevo' } });

    const submitBtn = screen.getByText(/Continuar/i);
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/projects', { name: 'Proyecto Nuevo' });
      expect(api.get).toHaveBeenCalledTimes(2); 
    });
  });
});