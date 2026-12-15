import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS, APP_CONFIG } from '@/constants/config';
import { deleteStorageItem, getStorageItem } from '@/src/utils/storage';
import { notifyUnauthorized } from './session-events';

let inMemoryAuthToken: string | null = null;

export const setMemoryAuthToken = (token: string | null) => {
    inMemoryAuthToken = token;
};

export class ApiError extends Error {
    status?: number;
    isNetworkError?: boolean;

    constructor(message: string, status?: number, isNetworkError?: boolean) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.isNetworkError = isNetworkError;
    }
}

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: APP_CONFIG.apiTimeoutMs,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

/** The API base URL actually in use (custom override from storage wins). */
export async function resolveApiBaseUrl(): Promise<string> {
    const custom = await getStorageItem(STORAGE_KEYS.CUSTOM_API_URL);
    if (custom && custom.includes('loca.lt')) {
        await deleteStorageItem(STORAGE_KEYS.CUSTOM_API_URL);
        return API_BASE_URL;
    }
    return custom && custom.trim().length > 0 ? custom.trim() : API_BASE_URL;
}

// Interceptor: Dynamically check custom API URL and attach Bearer token
apiClient.interceptors.request.use(
    async (config) => {
        try {
            const customUrl = await getStorageItem(STORAGE_KEYS.CUSTOM_API_URL);
            if (customUrl && customUrl.includes('loca.lt')) {
                await deleteStorageItem(STORAGE_KEYS.CUSTOM_API_URL);
            } else if (customUrl && customUrl.trim().length > 0) {
                config.baseURL = customUrl.trim();
            }
            const token = inMemoryAuthToken || (await getStorageItem(STORAGE_KEYS.AUTH_TOKEN));
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.warn('Failed in request interceptor:', error);
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor: Handle errors cleanly
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const activeUrl = error.config?.baseURL || API_BASE_URL;
        const isTimeout = error.code === 'ECONNABORTED' || error.message?.includes('timeout');
        const isNetworkErr = !error.response || error.code === 'ERR_NETWORK' || isTimeout;

        if (__DEV__ && isNetworkErr) {
            console.warn(
                `[API Network Error] Could not reach ${activeUrl}. (${error.message})`
            );
        }

        const status: number | undefined = error.response?.status;
        let message =
            error.response?.data?.error ||
            error.response?.data?.message ||
            error.message ||
            'Network request failed';

        if (status === 401 && !error.response?.data?.error && !error.response?.data?.message) {
            message = 'Invalid username or password.';
        } else if (isTimeout) {
            message = `Connection timed out (15s). Could not connect to ${activeUrl}.\nPlease verify your backend database server is running and reachable.`;
        } else if (!error.response) {
            message = `Cannot reach authentication database at ${activeUrl}.\nPlease ensure the backend server is running and accessible.`;
        }

        const url: string = error.config?.url ?? '';
        const isCredentialCall = url.includes('/auth/login') || url.includes('/auth/register');
        if (status === 401 && !isCredentialCall) {
            notifyUnauthorized();
        }

        return Promise.reject(new ApiError(message, status, isNetworkErr));
    }
);
