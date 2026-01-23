import { renderHook, waitFor } from '@testing-library/react';
import { useInfiniteAnimeSearch } from './useInfiniteAnimeSearch';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { animeService } from '@/features/anime/api/services';

jest.mock('@/features/anime/api/services', () => ({
    animeService: {
        searchAnimeWithPagination: jest.fn(),
    },
}));

describe('useInfiniteAnimeSearch', () => {
    let queryClient: QueryClient;

    beforeEach(() => {
        queryClient = new QueryClient();
        jest.clearAllMocks();
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    it('should call service with query and filters', async () => {
        (animeService.searchAnimeWithPagination as jest.Mock).mockResolvedValue({
            data: [],
            pagination: { has_next_page: false, current_page: 1 }
        });

        const filters = { status: 'airing' } as const;
        renderHook(() => useInfiniteAnimeSearch('Naruto', filters), { wrapper });

        await waitFor(() => {
            expect(animeService.searchAnimeWithPagination).toHaveBeenCalledWith('Naruto', 1, filters);
        });
    });
});
