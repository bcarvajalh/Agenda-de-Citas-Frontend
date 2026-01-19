import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import AdminUsers from './AdminUsers';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('AdminUsers Component', () => {
  const mockUsers = [
    { id: '1', email: 'admin@test.com', role: 'ADMIN' },
    { id: '2', email: 'user@test.com', role: 'USER' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.get).mockResolvedValue({ data: mockUsers });
  });

  test('debe cargar y mostrar la lista de usuarios', async () => {
    render(<AdminUsers />);

    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/users/users'));

    expect(await screen.findByText('admin@test.com')).toBeInTheDocument();
    expect(await screen.findByText('user@test.com')).toBeInTheDocument();
  });

  test('debe eliminar un usuario tras confirmar', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockImplementation(() => true);
    vi.mocked(api.delete).mockResolvedValue({});

    render(<AdminUsers />);

    const deleteButtons = await screen.findAllByTitle('Delete');
    fireEvent.click(deleteButtons[1]);

    expect(confirmSpy).toHaveBeenCalled();
    
    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith('/users/users/2');
      expect(screen.queryByText('user@test.com')).not.toBeInTheDocument();
    });
  });

  test('no debe eliminar si el usuario cancela el confirm', async () => {
    vi.spyOn(window, 'confirm').mockImplementation(() => false);

    render(<AdminUsers />);

    const deleteButtons = await screen.findAllByTitle('Delete');
    fireEvent.click(deleteButtons[0]);

    expect(api.delete).not.toHaveBeenCalled();
  });
});