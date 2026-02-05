import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'https://pet-manager-api.geia.vip';

export const httpClient = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});