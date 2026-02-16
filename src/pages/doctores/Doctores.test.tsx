import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Doctores from './doctores';
import { appointmentService } from '../../services/appointment.service';
import { BrowserRouter } from 'react-router-dom';

vi.mock('../../services/appointment.service', () => ({
  appointmentService: {
    getDoctorAgenda: vi.fn(),
    cancel: vi.fn(),
  }
}));

vi.mock('../../components/NavBar/Navbar', () => ({
  default: () => <nav>NavBar</nav>
}));

describe('Componente Doctores', () => {
  const mockAppointments = [
    {
      id: 'app-1',
      dateTime: '2026-05-20T10:00:00Z',
      patient: { name: 'Juan Perez' }
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    Storage.prototype.getItem = vi.fn(() => 'doc-123');
    window.confirm = vi.fn(() => true);
    window.alert = vi.fn();
  });

  it('debería mostrar las citas cuando el servicio devuelve datos', async () => {
    (appointmentService.getDoctorAgenda as any).mockResolvedValue(mockAppointments);

    render(
      <BrowserRouter>
        <Doctores />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Juan Perez')).toBeInTheDocument();
      expect(screen.getByText('10:00')).toBeInTheDocument();
    });
  });

  it('debería mostrar un mensaje si no hay citas programadas', async () => {
    (appointmentService.getDoctorAgenda as any).mockResolvedValue([]);

    render(
      <BrowserRouter>
        <Doctores />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/no tienes citas programadas/i)).toBeInTheDocument();
    });
  });

  it('debería llamar al servicio de cancelación al hacer clic en el botón', async () => {
    (appointmentService.getDoctorAgenda as any).mockResolvedValue(mockAppointments);
    (appointmentService.cancel as any).mockResolvedValue({});

    render(
      <BrowserRouter>
        <Doctores />
      </BrowserRouter>
    );

    const cancelBtn = await screen.findByRole('button', { name: /cancelar/i });
    fireEvent.click(cancelBtn);

    expect(window.confirm).toHaveBeenCalledWith("¿Estás seguro de que deseas cancelar esta cita?");
    expect(appointmentService.cancel).toHaveBeenCalledWith('app-1');
  });
});