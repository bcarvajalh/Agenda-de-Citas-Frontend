import api from '../api/axios';

export const LoginService = {
    

    login: async (email: string, password: string) => {
        const res = await api.post('/users/login', { email, password });

        if (res.data.token) {
            console.log("Token recibido:", res.data);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('userId', res.data.userId);
            localStorage.setItem('userRole', res.data.role);

            api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        }
        return res.data;
    },

    register: async (email: string, password: string) => {
        const res = await api.post('/users/register', { email, password });
        return res.data;
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};