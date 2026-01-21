import { IApiClient, ApiResponse, ApiError, RateLimitError } from './types';

export class FetchApiClient implements IApiClient {
    private baseUrl: string;

    constructor(baseUrl: string = '') {
        this.baseUrl = baseUrl;
    }

    async get<T>(endpoint: string, config?: RequestInit): Promise<ApiResponse<T>> {
        const url = `${this.baseUrl}${endpoint}`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                ...config,
                headers: {
                    'Content-Type': 'application/json',
                    ...config?.headers,
                },
            });

            if (!response.ok) {
                if (response.status === 429) {
                    throw new RateLimitError();
                }
                throw new ApiError(response.statusText || 'API Error', response.status);
            }

            const data = await response.json();
            return {
                data,
                status: response.status,
            };
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }
            // Handle network errors or other unexpected errors
            throw new ApiError(error instanceof Error ? error.message : 'Unknown Error', 500);
        }
    }
}
