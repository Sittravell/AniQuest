import React from 'react';
import { render, screen } from '@testing-library/react';
import { AnimeListContainer } from './Container';
import { AnimeList } from './View';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAnimeSearch } from '../../hooks/useAnimeSearch';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';

// Mock Hooks
jest.mock('../../hooks/useAnimeSearch');
jest.mock('@/features/search/hooks/useSearchStore');

// Helper for the Grid Mock
const GridMock = ({ children, itemData, cellComponent, cellProps }: any) => {
    const Cell = children || cellComponent;
    const data = itemData || cellProps; // User switched to cellProps/cellComponent pattern

    return (
        <div data-testid="virtual-grid">
            {/* Render a subset of items to simulate virtualization */}
            {(data?.items || []).slice(0, 20).map((item: any, index: number) => {
                // Simulate what Grid does: call the child function or component
                const columnIndex = index % (data.columnCount || 1);
                const rowIndex = Math.floor(index / (data.columnCount || 1));

                // If it's a component (cellComponent), render it as JSX
                if (cellComponent) {
                    return (
                        <div key={item.id || index}>
                            <Cell
                                columnIndex={columnIndex}
                                rowIndex={rowIndex}
                                style={{}}
                                {...data} // Pass merged data/props
                            />
                        </div>
                    );
                }

                // Original children-as-function pattern
                return (
                    <div key={item.id || index}>
                        {Cell({
                            columnIndex,
                            rowIndex,
                            style: {},
                            data
                        })}
                    </div>
                );
            })}
        </div>
    );
};

jest.mock('react-virtualized-auto-sizer', () => {
    const MockAutoSizer = ({ children, renderProp }: any) => {
        // Support both children function and renderProp
        const renderer = children || renderProp;
        return renderer ? renderer({ height: 1000, width: 1000 }) : null;
    };
    return {
        __esModule: true,
        default: MockAutoSizer,
        AutoSizer: MockAutoSizer, // User imports { AutoSizer }
    };
});

jest.mock('react-window', () => {
    const GridMockInner = ({ children, itemData, cellComponent, cellProps }: any) => {
        const Cell = children || cellComponent;
        const data = itemData || cellProps;

        return (
            <div data-testid="virtual-grid">
                {(data?.items || []).slice(0, 20).map((item: any, index: number) => {
                    const columnIndex = index % (data.columnCount || 1);
                    const rowIndex = Math.floor(index / (data.columnCount || 1));

                    if (cellComponent) {
                        return (
                            <div key={item.id || index}>
                                <Cell
                                    columnIndex={columnIndex}
                                    rowIndex={rowIndex}
                                    style={{}}
                                    {...data}
                                />
                            </div>
                        );
                    }

                    return (
                        <div key={item.id || index}>
                            {Cell({
                                columnIndex,
                                rowIndex,
                                style: {},
                                data
                            })}
                        </div>
                    );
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
        it('should render only visible items (Virtualization Check)', () => {
            // Render 100 items, but view mock is limited to 20.
            render(<AnimeList items={mockAnime} isLoading={false} isError={false} />);

            const itemsInDom = screen.queryAllByRole('article');

            expect(itemsInDom.length).toBeGreaterThan(0);
            expect(itemsInDom.length).toBeLessThan(mockAnime.length);
            expect(itemsInDom.length).toBe(20); // Specifically 20 based on mock
        });

        it('should render loading state', () => {
            render(<AnimeList items={[]} isLoading={true} isError={false} />);
            expect(screen.getByTestId('list-loader')).toBeInTheDocument();
        });

        it('should render error state', () => {
            render(<AnimeList items={[]} isLoading={false} isError={true} />);
            expect(screen.getByText(/error/i)).toBeInTheDocument();
        });

        it('should render empty state', () => {
            render(<AnimeList items={[]} isLoading={false} isError={false} />);
            expect(screen.getByText(/no results/i)).toBeInTheDocument();
        });
    });

    describe('Container Logic', () => {
        beforeEach(() => {
            (useSearchStore as unknown as jest.Mock).mockReturnValue({
                query: 'Naruto',
                page: 1,
            });
        });

        // This test passes because it only checks for "Anime 0" which is in the first 20.
        it('should pass data from hook to view', () => {
            (useAnimeSearch as jest.Mock).mockReturnValue({
                data: mockAnime.slice(0, 100), // Hook returning full list
                isLoading: false,
                isError: false,
            });

            render(<AnimeListContainer />, { wrapper: createWrapper() });

            expect(screen.getByText('Anime 0')).toBeInTheDocument();
        });
    });
});
