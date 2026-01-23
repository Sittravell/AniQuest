'use client';

import React, { memo } from 'react';
import { Grid, CellComponentProps } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { Anime } from '@/features/anime/types';
import { AnimeCard } from '../AnimeCard';
import { AnimeCardSkeleton } from '../AnimeCardSkeleton';
import { FilterBar } from '@/features/search/components/FilterBar';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';

interface CellDataProps {
    items: Anime[];
    columnCount: number;
    isFetchingNextPage?: boolean;
    hasNextPage?: boolean;
    fetchNextPage?: () => void;
    rowCount: number;
}

// Using a plain function or casting memo result properly
const GridCell = memo((props: CellComponentProps<CellDataProps>) => {
    const { columnIndex, rowIndex, style, items, columnCount, isFetchingNextPage, hasNextPage, fetchNextPage, rowCount } = props;

    const index = rowIndex * columnCount + columnIndex;

    // Side effect in render is generally bad, but common in infinite loaders
    if (hasNextPage && rowIndex >= rowCount - 1 && !isFetchingNextPage && fetchNextPage) {
        setTimeout(() => fetchNextPage(), 0);
    }

    if (index >= items.length) {
        if (hasNextPage) {
            return (
                <div style={style} className="p-2">
                    <AnimeCardSkeleton />
                </div>
            );
        }
        return null;
    }

    const anime = items[index];

    return (
        <div style={style} className="p-2">
            <AnimeCard anime={anime} />
        </div>
    );
});
GridCell.displayName = 'AnimeListCell';

interface AnimeListProps {
    items: Anime[];
    isFetchingNextPage?: boolean;
    hasNextPage?: boolean;
    fetchNextPage?: () => void;
    isLoading: boolean
    isError: boolean
    error: Error | null
}

export const AnimeList = ({
    items,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isLoading,
    isError,
    error
}: AnimeListProps) => {
    const { query } = useSearchStore();

    type RenderProp = (params: { height: number | undefined; width: number | undefined }) => React.ReactNode;

    const renderGrid: RenderProp = ({ height, width }) => {
        if (!height || !width) return <div style={{ height: '100%', width: '100%' }} />;

        // Responsive Logic
        let columnCount = 2; // Mobile Default
        if (width >= 640) columnCount = 3; // Tablet
        if (width >= 1024) columnCount = 5; // Laptop/Desktop

        const actualColumnWidth = width / columnCount;

        const itemCount = hasNextPage ? items.length + columnCount : items.length;
        const rowCount = Math.ceil(itemCount / columnCount);

        // Compact height: Image aspect ratio (3/4 = 0.75) implies height = width * 1.333
        // Plus content height (~60px) + padding
        const rowHeight = (actualColumnWidth * 1.33) + 70;

        return (
            <Grid<CellDataProps>
                columnCount={columnCount}
                columnWidth={actualColumnWidth}
                rowCount={rowCount}
                rowHeight={rowHeight}
                style={{ height, width }}
                cellProps={{
                    items,
                    columnCount,
                    isFetchingNextPage,
                    hasNextPage,
                    fetchNextPage,
                    rowCount
                }}
                cellComponent={GridCell as any}
            />
        );
    };

    const renderContent = () => {
        if (isLoading || isError) {
            return null;
        }

        if (items.length > 0) {
            return (
                <AutoSizer renderProp={renderGrid} />
            );
        }

        if (query.length === 0) {
            return (
                <div className="text-center py-20 text-gray-500">
                    Type something on search bar to start searching.
                </div>
            );
        }

        return (
            <div className="text-center py-20 text-gray-500">
                No results found.
            </div>
        );
    }

    return (
        <div className="space-y-4 h-full">
            <FilterBar />

            <div className="h-[calc(100vh-200px)] w-full">
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
                        {Array.from({ length: 15 }).map((_, i) => (
                            <div key={i} className="aspect-[3/4]">
                                <AnimeCardSkeleton />
                            </div>
                        ))}
                    </div>
                )}

                {isError && (
                    <div className="text-center py-10 text-red-500">
                        <p>Error: {error?.message}</p>
                    </div>
                )}

                {renderContent()}
            </div>
        </div>
    );
};
