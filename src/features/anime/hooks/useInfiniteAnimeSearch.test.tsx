import { renderHook, waitFor } from '@testing-library/react';
import { useInfiniteAnimeSearch } from './useInfiniteAnimeSearch';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { animeService } from '../api/services';

// Mock Service Instance
jest.mock('../api/services', () => ({
    animeService: {
        searchAnimeWithPagination: jest.fn(),
    },
}));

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

describe('useInfiniteAnimeSearch', () => {
    const mockSearch = animeService.searchAnimeWithPagination as jest.Mock;

    beforeEach(() => {
        mockSearch.mockClear();
    });

    it('should fetch first page', async () => {
        mockSearch.mockResolvedValue({
            data: [{ id: 1, title: 'Naruto' }],
            pagination: { has_next_page: true, last_visible_page: 2, current_page: 1 },
        });

        const { result } = renderHook(() => useInfiniteAnimeSearch('Naruto'), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data?.pages[0].data).toHaveLength(1);
        expect(mockSearch).toHaveBeenCalledWith('Naruto', 1);
    });

    it('should determine next page', async () => {
        mockSearch.mockResolvedValue({
            data: [],
            pagination: { has_next_page: true, last_visible_page: 3, current_page: 1 },
        });

        const { result } = renderHook(() => useInfiniteAnimeSearch('Naruto'), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        // Manually check logic by inspecting the hook configuration is hard with renderHook, 
        // but we can check if fetchNextPage calls the service with page 2.

        await result.current.fetchNextPage();

        await waitFor(() => expect(mockSearch).toHaveBeenCalledWith('Naruto', 2));
    });

    it('should not show next page if no more pages', async () => {
        mockSearch.mockResolvedValue({
            data: [],
            pagination: { has_next_page: false, last_visible_page: 1, current_page: 1 },
        });

        const { result } = renderHook(() => useInfiniteAnimeSearch('Naruto'), {
            wrapper: createWrapper(),
        });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.hasNextPage).toBe(false);
    });
});
