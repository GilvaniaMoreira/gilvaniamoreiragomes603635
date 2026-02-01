import { httpClient } from '../http/client';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';

export abstract class BaseFacade {
    protected async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await httpClient.get(url, config);
        return response.data;
    }

    protected async post<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response: AxiosResponse<T> = await httpClient.post(url, data, config);
        return response.data;
    }

    protected async put<T>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response: AxiosResponse<T> = await httpClient.put(url, data, config);
        return response.data;
    }

    protected async delete<T>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response: AxiosResponse<T> = await httpClient.delete(url, config);
        return response.data;
    }
}
