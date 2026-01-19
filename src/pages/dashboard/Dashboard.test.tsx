import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import Dashboard from './dashboard';

vi.mock('../../components/SIdebar/Sidebar', () => ({
  default: ({ onSelectProject, activeId }: any) => (
    <div data-testid="sidebar-mock">
      <button onClick={() => onSelectProject('project-123')}>Select Project</button>
      <span>Active: {activeId}</span>
    </div>
  ),
}));

vi.mock('../../components/Board/Board', () => ({
  default: ({ projectId }: any) => (
    <div data-testid="board-mock">
      Project ID in Board: {projectId || 'none'}
    </div>
  ),
}));

describe('Dashboard Component', () => {
  test('debe renderizar el Sidebar y el Board inicialmente sin proyecto', () => {
    render(<Dashboard />);
    
    expect(screen.getByTestId('sidebar-mock')).toBeInTheDocument();
    expect(screen.getByTestId('board-mock')).toBeInTheDocument();
    expect(screen.getByText(/Project ID in Board: none/i)).toBeInTheDocument();
  });

  test('debe actualizar el projectId en el Board cuando se selecciona uno en el Sidebar', () => {
    render(<Dashboard />);

    // Simulamos que el usuario hace clic en un proyecto dentro del Sidebar
    const selectBtn = screen.getByText('Select Project');
    fireEvent.click(selectBtn);

    // Verificamos que el estado fluyó hacia el Board
    expect(screen.getByText(/Project ID in Board: project-123/i)).toBeInTheDocument();
    expect(screen.getByText(/Active: project-123/i)).toBeInTheDocument();
  });
});