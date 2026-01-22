import React, { CSSProperties } from 'react';
import { Grid } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { Anime } from '../../types';
import { AnimeCard } from '../AnimeCard';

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
            <div className="flex h-64 items-center justify-center p-8 text-xl text-gray-500" data-testid="list-loader">
                Loading...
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
        if (index >= items.length) {
            return null;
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
                    const rowCount = Math.ceil(items.length / columnCount);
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
            {isFetchingNextPage && (
                <div className="flex justify-center p-4 text-gray-500 text-sm">
                    Loading more...
                </div>
            )}
        </div>
    );
};
