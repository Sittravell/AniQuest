import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAnimeDetail } from './useAnimeDetail';
import { JikanService } from '../api/jikan.service';

// Mock the JikanService class module
jest.mock('../api/jikan.service');

describe('useAnimeDetail', () => {
    let queryClient: QueryClient;
    let mockGetAnimeById: jest.Mock;

    beforeEach(() => {
        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false,
                },
            },
        });

        // Get the mock instance created when useAnimeDetail was imported
        const mockJikanServiceInstance = (JikanService as unknown as jest.Mock).mock.instances[0];
        mockGetAnimeById = mockJikanServiceInstance.getAnimeById;
        mockGetAnimeById.mockReset();
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    it('should fetch anime details successfully', async () => {
        const mockData = { id: 1, title: 'Test Anime' };
        mockGetAnimeById.mockResolvedValue(mockData);

        const { result } = renderHook(() => useAnimeDetail(1), { wrapper });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data).toEqual(mockData);
        expect(mockGetAnimeById).toHaveBeenCalledWith(1);
    });

    it('should not fetch if id is invalid', async () => {
        // @ts-ignore
        const { result } = renderHook(() => useAnimeDetail(null), { wrapper });

        expect(result.current.isLoading).toBe(false); // Should likely be idle or pending but paused
        // With 'enabled: !!id', status stays 'pending' but fetch doesn't fire.
        expect(result.current.isFetched).toBe(false);
        expect(mockGetAnimeById).not.toHaveBeenCalled();
    });

    it('should handle errors', async () => {
        const error = new Error('API Error');
        mockGetAnimeById.mockRejectedValue(error);

        const { result } = renderHook(() => useAnimeDetail(1), { wrapper });

        await waitFor(() => expect(result.current.isError).toBe(true), { timeout: 3000 });

        expect(result.current.error).toBeInstanceOf(Error);
    });
});
