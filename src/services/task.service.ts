import api from '../api/axios';

export const TaskService = {
  getAll: async () => {
    const res = await api.get('/tasks');
    return res.data;
  },

  create: async (title: string, projectId: string) => {
    const res = await api.post('/tasks', { 
      title, 
      status: 'TODO',
      projectId: projectId
    });
    return res.data;
  },

  updateStatus: async (id: string, status: string) => {
    const res = await api.patch(`/tasks/${id}`, { status });
    return res.data;
  },

  delete: async (id: string) => {
    await api.delete(`/tasks/${id}`);
  }
};