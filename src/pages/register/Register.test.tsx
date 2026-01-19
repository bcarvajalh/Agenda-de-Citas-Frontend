import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import Register from './register';
import { LoginService } from '../../services/login.service';

vi.mock('../../services/login.service', () => ({
  LoginService: {
    register: vi.fn(),
  },
}));

describe('Register Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('debe renderizar los campos de entrada y el botón', () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText(/Correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Contraseña/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Crear Cuenta/i })).toBeInTheDocument();
  });

  test('debe mostrar mensaje de éxito al registrarse correctamente', async () => {
    vi.mocked(LoginService.register).mockResolvedValue({ message: 'Success' });

    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/Correo electrónico/i), { target: { value: 'nuevo@usuario.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    const successMsg = await screen.findByText((content) => content.includes('Usuario creado con éxito'));
    
    expect(successMsg).toBeInTheDocument();
    expect(LoginService.register).toHaveBeenCalledWith('nuevo@usuario.com', 'password123');
  });

  test('debe mostrar mensaje de error si el registro falla', async () => {
  vi.mocked(LoginService.register).mockRejectedValue(new Error('User exists'));

  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByPlaceholderText(/Correo electrónico/i), { target: { value: 'error@test.com' } });
  fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: '123456' } });

  const submitBtn = screen.getByRole('button', { name: /Crear Cuenta/i });
  fireEvent.click(submitBtn);

  await waitFor(() => {
    const modalText = screen.queryByText(/Error al crear el usuario/i);
    expect(modalText).toBeInTheDocument();
  }, { timeout: 2000 });
});
});