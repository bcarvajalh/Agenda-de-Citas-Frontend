import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Pacientes from '../../pages/pacientes/pacientes';
import { appointmentService } from '../../services/appointment.service';
import { BrowserRouter } from 'react-router-dom';

vi.mock('../../services/appointment.service', () => ({
  appointmentService: {
    getDoctors: vi.fn(),
    getOccupiedSlots: vi.fn(),
    schedule: vi.fn(),
  }
}));

vi.mock('../../components/NavBar/Navbar', () => ({
  default: () => <nav>NavBar</nav>
}));

describe('Componente Pacientes', () => {
  const mockDoctors = [
    { id: '1', name: 'Dr. Casas', email: 'casas@med.com' },
    { id: '2', name: 'Dr. Diaz', email: 'diaz@med.com' }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (appointmentService.getDoctors as any).mockResolvedValue(mockDoctors);
    (appointmentService.getOccupiedSlots as any).mockResolvedValue([]);
  });

  it('debería mostrar la lista de médicos al cargar', async () => {
    render(
      <BrowserRouter>
        <Pacientes />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Dr. Casas')).toBeInTheDocument();
      expect(screen.getByText('Dr. Diaz')).toBeInTheDocument();
    });
  });

  it('debería habilitar el botón de confirmar solo cuando se elige médico y hora', async () => {
  const { container } = render(
    <BrowserRouter>
      <Pacientes />
    </BrowserRouter>
  );

  const btn = screen.getByRole('button', { name: /confirmar cita/i });
  expect(btn).toBeDisabled();

  await waitFor(() => {
    const doctorCard = screen.getByText(/Dr. Casas/i);
    fireEvent.click(doctorCard);
  });
  
  const dateInput = container.querySelector('input[type="date"]');
  
  if (dateInput) {
    fireEvent.change(dateInput, { target: { value: '2026-05-20' } });
  } else {
    throw new Error('No se encontró el input de fecha');
  }

  await waitFor(() => {
    const hourBtn = screen.getByText('08:00');
    fireEvent.click(hourBtn);
  });

  expect(btn).not.toBeDisabled();
  });

  
});