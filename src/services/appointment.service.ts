import api from '../api/axios';

export interface Doctor {
    id: string;
    name: string;
    email: string;
}


export interface AppointmentData {
    doctorId: string;
    patientId: string;
    dateTime: string;
}

export const appointmentService = {
    getDoctors: async (): Promise<Doctor[]> => {
        const response = await api.get('/citas/doctors');
        return response.data;
    },

    schedule: async (data: AppointmentData) => {
        const response = await api.post('/citas/schedule', data);
        return response.data;
    },

    getDoctorAgenda: async (doctorId: string, date: string) => {
        const response = await api.get(`/citas/agenda/${doctorId}`, {
      params: { date } 
    });
        return response.data;
    },

    getOccupiedSlots: async (doctorId: string, date: string): Promise<string[]> => {
        const response = await api.get(`/citas/agenda/${doctorId}?date=${date}`);
        return response.data.map((app: any) => {
            const d = new Date(app.dateTime);
            return d.getUTCHours().toString().padStart(2, '0') + ":00";
        });
    },

    cancel: async (appointmentId: string): Promise<void> => {
    await api.delete(`/citas/cancel/${appointmentId}`);
  }
    



};