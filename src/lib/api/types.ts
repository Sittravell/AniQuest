export interface ApiResponse<T = any> {
    data: T;
    status: number;
}

export class ApiError extends Error {
    constructor(public message: string, public status: number, public code?: string) {
        super(message);
        this.name = 'ApiError';
    }
}

export class RateLimitError extends ApiError {
    constructor(message: string = 'Too many requests, please try again later.') {
        super(message, 429, 'RATE_LIMIT_EXCEEDED');
        this.name = 'RateLimitError';
    }
}

export interface IApiClient {
    get<T>(url: string, config?: RequestInit): Promise<ApiResponse<T>>;
}
