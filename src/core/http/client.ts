import axios from 'axios';

export const httpClient = axios.create({
    baseURL: 'https://pet-manager-api.geia.vip',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

