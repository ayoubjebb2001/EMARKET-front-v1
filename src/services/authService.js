import api from './axios';

export const authService = {
    register: async (userData) => {
        return await api.post('/auth/signup', userData);
    },    
    login: async (credentials) => {
        return await api.post('/auth/login', credentials);
    },
};