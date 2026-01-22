import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAnimeSearch } from './useAnimeSearch';
import { JikanService } from '@/features/anime/api/jikan.service';

// Mock the entire module
jest.mock('@/features/anime/api/jikan.service');

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });
    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

describe('useAnimeSearch', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should NOT fetch when query is empty', async () => {
        const { result } = renderHook(() => useAnimeSearch('', 1), {
            wrapper: createWrapper(),
        });

        expect(result.current.isPending).toBe(true); // Enabled: false, so it stays pending (idle) or status: 'pending' depending on v5
        expect(result.current.fetchStatus).toBe('idle');
        expect(JikanService.prototype.searchAnime).not.toHaveBeenCalled();
    });

    it('should fetch anime when query is provided', async () => {
        (JikanService.prototype.searchAnime as jest.Mock).mockResolvedValue([
            { id: 1, title: 'Naruto' }
        ]);

        const { result } = renderHook(() => useAnimeSearch('Naruto', 1), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data).toHaveLength(1);
        expect(result.current.data?.[0].title).toBe('Naruto');
        expect(JikanService.prototype.searchAnime).toHaveBeenCalledWith('Naruto', 1);
    });

    it('should handle errors', async () => {
        (JikanService.prototype.searchAnime as jest.Mock).mockRejectedValue(new Error('API Error'));

        const { result } = renderHook(() => useAnimeSearch('Naruto', 1), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isError).toBe(true));

        expect(result.current.error?.message).toBe('API Error');
    });
});
