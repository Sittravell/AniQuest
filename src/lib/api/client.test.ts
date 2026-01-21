import { FetchApiClient } from './client';

// Mock global fetch
global.fetch = jest.fn();

describe('FetchApiClient', () => {
    let client: FetchApiClient;

    beforeEach(() => {
        client = new FetchApiClient('https://api.example.com');
        (global.fetch as jest.Mock).mockClear();
    });

    it('should perform a GET request with correct URL', async () => {
        const mockResponse = { data: 'test' };
        (global.fetch as jest.Mock).mockResolvedValueOnce({
            ok: true,
            json: async () => mockResponse,
            status: 200,
        });

        const response = await client.get('/items');

        expect(global.fetch).toHaveBeenCalledWith(
            'https://api.example.com/items',
            expect.objectContaining({ method: 'GET' })
        );
        expect(response).toEqual({
            data: mockResponse,
            status: 200,
        });
    });

    it('should throw an error when response is not ok', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
            ok: false,
            status: 500,
            statusText: 'Internal Server Error',
        });

        await expect(client.get('/items')).rejects.toThrow();
    });
});
