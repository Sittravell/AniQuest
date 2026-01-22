import React, { CSSProperties } from 'react';
import { Grid } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { Anime } from '../../types';
import { AnimeCard } from '../AnimeCard';

import { AnimeCardSkeleton } from '../AnimeCardSkeleton';

interface AnimeListProps {
    items: Anime[];
    isLoading: boolean;
    isError: boolean;
    hasNextPage?: boolean;
    isFetchingNextPage?: boolean;
    fetchNextPage?: () => void;
}

export const AnimeList: React.FC<AnimeListProps> = ({
    items,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage
}) => {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 p-4 h-[800px] overflow-hidden">
                {Array.from({ length: 15 }).map((_, i) => (
                    <AnimeCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex h-64 items-center justify-center p-8 text-red-500">
                Error loading anime. Please try again.
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center p-8 text-gray-500">
                No results found.
            </div>
        );
    }

    // Cell Renderer for the Grid
    // Cell Renderer for the Grid
    // Cell Renderer for the Grid
    const Cell = ({ columnIndex, rowIndex, style, items, columnCount, isFetchingNextPage, hasNextPage, fetchNextPage, rowCount }: { columnIndex: number; rowIndex: number; style: CSSProperties; items: Anime[]; columnCount: number; isFetchingNextPage?: boolean; hasNextPage?: boolean; fetchNextPage?: () => void; rowCount: number }) => {
        const index = rowIndex * columnCount + columnIndex;

        React.useEffect(() => {
            if (rowIndex >= rowCount - 1 && hasNextPage && !isFetchingNextPage) {
                fetchNextPage?.();
            }
        }, [rowIndex, rowCount, hasNextPage, isFetchingNextPage, fetchNextPage]);

        // Virtualization might ask for cells out of bounds in the last row
        // Or if we artificially increased item count for skeletons
        if (index >= items.length) {
            // Only render skeleton if it's within our expected "loading" range
            // (handled by rowCount calculation effectively, but good to be safe)
            return <div style={style} className="p-2"><AnimeCardSkeleton /></div>;
        }

        const anime = items[index];

        return (
            <AnimeCard anime={anime} style={style} />
        );
    };

    return (
        <div className="h-[800px] w-full flex flex-col">
            <div className="flex-1">
                <AutoSizer renderProp={({ height, width }) => {
                    if (height === undefined || width === undefined) return null;

                    const columnCount = Math.max(1, Math.floor(width / 250));
                    // If we have a next page, add placeholders for a smooth loading experience
                    const itemCount = hasNextPage ? items.length + columnCount : items.length;
                    const rowCount = Math.ceil(itemCount / columnCount);
                    const columnWidth = width / columnCount;
                    const rowHeight = 450;

                    return (
                        <Grid<{ items: Anime[]; columnCount: number; isFetchingNextPage?: boolean; hasNextPage?: boolean; fetchNextPage?: () => void; rowCount: number }>
                            columnCount={columnCount}
                            columnWidth={columnWidth}
                            rowCount={rowCount}
                            rowHeight={rowHeight}
                            style={{ height, width }}
                            cellProps={{ items, columnCount, isFetchingNextPage, hasNextPage, fetchNextPage, rowCount }}
                            cellComponent={Cell}
                        />
                    );
                }} />
            </div>
        </div>
    );
};
