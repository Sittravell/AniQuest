import React from 'react';
import { render, screen, act, waitFor } from '@testing-library/react';
import { AnimeListContainer } from './Container';
import { AnimeList } from './View';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useInfiniteAnimeSearch } from '../../hooks/useInfiniteAnimeSearch';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';

// Mock Hooks
jest.mock('../../hooks/useInfiniteAnimeSearch');
jest.mock('@/features/search/hooks/useSearchStore');

// Mocks
jest.mock('react-virtualized-auto-sizer', () => {
    const MockAutoSizer = ({ children, renderProp }: any) => {
        const renderer = children || renderProp;
        return renderer ? renderer({ height: 1000, width: 1000 }) : null;
    };
    return {
        __esModule: true,
        default: MockAutoSizer,
        AutoSizer: MockAutoSizer,
    };
});

jest.mock('react-window', () => {
    const GridMockInner = ({ children, itemData, cellComponent, cellProps, ...props }: any) => {
        const Cell = children || cellComponent;
        const data = itemData || cellProps;

        return (
            <div data-testid="virtual-grid">
                {Array.from({ length: (props.rowCount || 1) * (props.columnCount || 1) }).map((_, index) => {
                    const columnIndex = index % (props.columnCount || 1);
                    const rowIndex = Math.floor(index / (props.columnCount || 1));

                    if (Cell) {
                        return (
                            <div key={index}>
                                <Cell
                                    columnIndex={columnIndex}
                                    rowIndex={rowIndex}
                                    style={{}}
                                    {...data}
                                />
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        );
    };
    return {
        FixedSizeGrid: GridMockInner,
        Grid: GridMockInner,
    };
});

const mockAnime = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    title: `Anime ${i}`,
    imageUrl: 'http://test.com/img.jpg',
    synopsis: 'Test',
    score: 9.0,
}));

const createWrapper = () => {
    const queryClient = new QueryClient();
    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

describe('AnimeList', () => {
    describe('View Component (Virtualization)', () => {
        it('should trigger fetchNextPage when scrolling to bottom', async () => {
            const fetchNextPage = jest.fn();
            (useSearchStore as unknown as jest.Mock).mockReturnValue({
                query: 'Naruto',
                filters: {},
            });
            render(
                <AnimeList
                    items={mockAnime}
                    isLoading={false}
                    isError={false}
                    hasNextPage={true}
                    fetchNextPage={fetchNextPage}
                />
            );

            // Simulate scrolling to the end
            // Calculated: 1000px width / 250px col = 4 cols.
            // 100 items / 4 cols = 25 rows.
            // We need visibleRowStopIndex >= 25 - 1 = 24.

            // Trigger happens automatically via Cell sentinel because we render all items including the last one

            await waitFor(() => {
                expect(fetchNextPage).toHaveBeenCalled();
            });
        });

        it('should NOT trigger fetchNextPage if fetching', () => {
            const fetchNextPage = jest.fn();
            (useSearchStore as unknown as jest.Mock).mockReturnValue({
                query: 'Naruto',
                filters: {},
            });
            render(
                <AnimeList
                    items={mockAnime}
                    isLoading={false}
                    isError={false}
                    hasNextPage={true}
                    isFetchingNextPage={true}
                    fetchNextPage={fetchNextPage}
                />
            );

            // Trigger happens automatically but fetching is true, so no fetch should occur

            expect(fetchNextPage).not.toHaveBeenCalled();
        });

        it('should render loading more indicator', () => {
            (useSearchStore as unknown as jest.Mock).mockReturnValue({
                query: 'Naruto',
                filters: {},
            });
            render(
                <AnimeList
                    items={mockAnime}
                    isLoading={false}
                    isError={false}
                    hasNextPage={true}
                    isFetchingNextPage={true}
                />
            );
            const skeletons = screen.getAllByTestId('anime-card-skeleton');
            expect(skeletons.length).toBeGreaterThan(0);
        });
    });

    describe('Container Logic', () => {
        beforeEach(() => {
            (useSearchStore as unknown as jest.Mock).mockReturnValue({
                query: 'Naruto',
                filters: {},
            });
        });

        it('should pass data and infinite props to view', () => {
            const mockFetchNextPage = jest.fn();
            (useInfiniteAnimeSearch as jest.Mock).mockReturnValue({
                data: {
                    pages: [{ data: mockAnime.slice(0, 50) }],
                },
                isLoading: false,
                isError: false,
                hasNextPage: true,
                fetchNextPage: mockFetchNextPage,
                isFetchingNextPage: false,
            });

            render(<AnimeListContainer />, { wrapper: createWrapper() });

            expect(screen.getByText('Anime 0')).toBeInTheDocument();

            // Verify items prop is flattened (implied by rendering 'Anime 0' which is in data)
        });
    });
});
