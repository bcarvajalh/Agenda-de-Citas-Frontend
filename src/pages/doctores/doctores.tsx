import { useEffect, useState } from 'react';
import { appointmentService } from '../../services/appointment.service';
import { Clock, User, CalendarDays, ClipboardList } from 'lucide-react';
import NavBar from '../../components/NavBar/Navbar';
import './doctores.css';

const Doctores = () => {
  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const doctorId = localStorage.getItem('userId') || '';

  useEffect(() => {
    loadAgenda();
  }, [selectedDate]);

  const loadAgenda = async () => {
    try {
      const data = await appointmentService.getDoctorAgenda(doctorId, selectedDate);
      setAppointments(data);
    } catch (err) {
      console.error("Error al cargar la agenda");
    }
  };

  const handleCancel = async (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas cancelar esta cita?")) {
      try {
        await appointmentService.cancel(id);
        loadAgenda();
        alert("Cita cancelada correctamente");
      } catch (err) {
        alert("Error al intentar cancelar la cita");
      }
    }
  };

  return (
    <div className="doctores-container">
      <NavBar />
      
      <header className="agenda-header">
        <div className="agenda-title">
          <h1>Mi Agenda Médica</h1>
          <p>Gestiona tus consultas programadas</p>
        </div>
        
        <div className="date-picker-wrapper">
          <CalendarDays className="text-blue-600" size={18} />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-input"
          />
        </div>
      </header>

      {appointments.length === 0 ? (
        <div className="empty-state">
          <ClipboardList className="empty-state-icon" size={48} />
          <p>No tienes citas programadas para este día.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="agenda-table">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Paciente</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((app: any) => (
                <tr key={app.id}>
                  <td>
                    <div className="cell-with-icon">
                      <Clock size={16} className="text-blue-500" />
                      {new Date(app.dateTime).getUTCHours().toString().padStart(2, '0')}:00
                    </div>
                  </td>
                  <td>
                    <div className="patient-info">
                      <div className="patient-avatar">
                        {app.patient?.name?.charAt(0)}
                      </div>
                      {app.patient?.name}
                    </div>
                  </td>
                  <td>
                    <span className="status-badge">Confirmada</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => handleCancel(app.id)}
                      className="btn-cancel"
                    >
                      Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Doctores;