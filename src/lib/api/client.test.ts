import { FetchApiClient } from './client';
import { ApiError, RateLimitError } from './types';

// Mock global fetch
global.fetch = jest.fn();

describe('FetchApiClient (Integration)', () => {
    let client: FetchApiClient;

    beforeEach(() => {
        jest.clearAllMocks();
        jest.useFakeTimers();
        client = new FetchApiClient('http://test.com');
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should retry on 429 errors', async () => {
        // First 2 calls fail with 429, 3rd succeeds
        (global.fetch as jest.Mock)
            .mockResolvedValueOnce({ ok: false, status: 429 })
            .mockResolvedValueOnce({ ok: false, status: 429 })
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: async () => ({ data: 'success' })
            });

        const promise = client.get('/test');

        // Fast-forward timers to handle backoff delays
        // 1st retry: 1000ms, 2nd retry: 2000ms
        // Total wait: 3000ms + rate limiter delays

        await jest.runAllTimersAsync();

        const result = await promise;
        expect(result.data).toEqual({ data: 'success' });
        expect(global.fetch).toHaveBeenCalledTimes(3);
    });

    it('should fail after max retries', async () => {
        (global.fetch as jest.Mock).mockResolvedValue({ ok: false, status: 429 });

        const promise = client.get('/test');

        // Attach expectation *before* timer flush to capture rejection cleanly
        const expectation = expect(promise).rejects.toThrow();

        await jest.runAllTimersAsync();

        await expectation;
        // We can also check type specifically if needed, but checking it throws is good first step
        expect(global.fetch).toHaveBeenCalledTimes(4); // Initial + 3 retries
    });

    // Keeping existing basic tests
    it('should perform a GET request with correct URL', async () => {
        const mockResponse = { data: 'test' };
        (global.fetch as jest.Mock).mockResolvedValueOnce({
            ok: true,
            json: async () => mockResponse,
            status: 200,
        });

        const response = await client.get('/items');

        expect(global.fetch).toHaveBeenCalledWith(
            'http://test.com/items',
            expect.objectContaining({ method: 'GET' })
        );
        expect(response).toEqual({
            data: mockResponse,
            status: 200,
        });
    });
});
