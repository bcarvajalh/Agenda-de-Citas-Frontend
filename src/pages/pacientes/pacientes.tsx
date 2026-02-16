import { useEffect, useState } from 'react';
import { appointmentService, type Doctor } from '../../services/appointment.service';
import NavBar from '../../components/NavBar/Navbar';
import './pacientes.css';

const Pacientes = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedHour, setSelectedHour] = useState('');

  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      checkAvailability();
    }
  }, [selectedDoctor, selectedDate]);

  const HOURS = [
    "08:00", "09:00", "10:00", "11:00",
    "14:00", "15:00", "16:00", "17:00"
  ];

  useEffect(() => {
    loadDoctors();
  }, []);

  const checkAvailability = async () => {
    try {
      const occupied = await appointmentService.getOccupiedSlots(selectedDoctor, selectedDate);
      setOccupiedSlots(occupied);
    } catch (err) {
      console.error("Error consultando disponibilidad");
    }
  };

  const loadDoctors = async () => {
    try {
      const data = await appointmentService.getDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Error al cargar médicos");
    }
  };

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullDateTime = `${selectedDate}T${selectedHour}:00Z`;

    try {
      await appointmentService.schedule({
        doctorId: selectedDoctor,
        patientId: localStorage.getItem('userId') || '',
        dateTime: fullDateTime
      });
      alert("Cita agendada");
    } catch (err: any) {
      alert(err.response?.data?.error || "Horario no disponible");
    }
  };


  return (

    <div className="paciente-container">
      <NavBar />
      <div className="paciente-content">
        <h1 className="panel-title">Panel de Paciente</h1>

        {message.text && (
          <div className={`message-alert ${message.type === 'success' ? 'message-success' : 'message-error'}`}>
            {message.text}
          </div>
        )}

        <div className="panel-grid">
          <section className="doctors-section">
            <h2 className="input-label" style={{ fontSize: '1.2rem' }}>Especialistas</h2>
            {doctors.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoctor(doc.id)}
                className={`doctor-card ${selectedDoctor === doc.id ? 'doctor-card-selected' : ''}`}
              >
                <p className="doctor-name">{doc.name}</p>
                <p className="doctor-email">{doc.email}</p>
              </div>
            ))}
          </section>

          <section className="booking-card">
            <form onSubmit={handleSchedule}>
              <div>
                <label className="input-label">1. Selecciona el Día</label>
                <input
                  type="date"
                  className="input-date"
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {selectedDate && selectedDoctor && (
                <div>
                  <label className="input-label">2. Horarios Disponibles</label>
                  <div className="hours-grid">
                    {HOURS.map((hour) => (
                      <button
                        key={hour}
                        type="button"
                        disabled={occupiedSlots.includes(hour)}
                        onClick={() => setSelectedHour(hour)}
                        className={`hour-button ${selectedHour === hour ? 'hour-button-selected' : ''}`}
                      >
                        {hour}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" disabled={!selectedDoctor || !selectedHour} className="btn-submit">
                Confirmar Cita
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Pacientes;