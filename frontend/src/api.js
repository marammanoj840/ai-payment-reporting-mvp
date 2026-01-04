import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getReports = async () => {
    const response = await api.get('/reports');
    return response.data;
};

export const getTransactions = async () => {
    const response = await api.get('/transactions');
    return response.data;
};

export const getAnalytics = async () => {
    const response = await api.get('/analytics');
    return response.data;
};

export const getForecast = async () => {
    const response = await api.get('/forecast');
    return response.data;
};

export const sendChatQuery = async (query) => {
    const response = await api.post('/chat', { query });
    return response.data;
};

export default api;
