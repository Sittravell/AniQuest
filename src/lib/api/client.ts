import { IApiClient, ApiResponse, ApiError, RateLimitError } from './types';

import { RateLimiter } from './rate-limiter';

export class FetchApiClient implements IApiClient {
    private baseUrl: string;
    private rateLimiter: RateLimiter;

    constructor(baseUrl: string = '') {
        this.baseUrl = baseUrl;
        // Jikan API Limit: 3 requests per second
        this.rateLimiter = new RateLimiter(3, 1000);
    }

    async get<T>(endpoint: string, config?: RequestInit): Promise<ApiResponse<T>> {
        return this.rateLimiter.add(() => this.executeWithRetry<ApiResponse<T>>(() => this.performRequest<T>(endpoint, config)));
    }

    private async performRequest<T>(endpoint: string, config?: RequestInit): Promise<ApiResponse<T>> {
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
            throw new ApiError(error instanceof Error ? error.message : 'Unknown Error', 500);
        }
    }

    private async executeWithRetry<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
        try {
            return await fn();
        } catch (error) {
            if (retries > 0 && error instanceof RateLimitError) {
                await new Promise(resolve => setTimeout(resolve, delay));
                return this.executeWithRetry(fn, retries - 1, delay * 2);
            }
            throw error;
        }
    }
}
