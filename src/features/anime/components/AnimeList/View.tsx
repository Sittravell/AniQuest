import React, { CSSProperties } from 'react';
import { Grid } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { Anime } from '../../types';
import { AnimeCard } from '../AnimeCard';

interface AnimeListProps {
    items: Anime[];
    isLoading: boolean;
    isError: boolean;
}

export const AnimeList: React.FC<AnimeListProps> = ({ items, isLoading, isError }) => {
    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center p-8 text-xl text-gray-500" data-testid="list-loader">
                {/* Simple loader as requested */}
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
    const Cell = ({ columnIndex, rowIndex, style, items, columnCount }: { columnIndex: number; rowIndex: number; style: CSSProperties; items: Anime[]; columnCount: number }) => {
        const index = rowIndex * columnCount + columnIndex;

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
        <div className="h-[800px] w-full">
            <AutoSizer renderProp={({ height, width }) => {
                if (height === undefined || width === undefined) return null;

                // Responsive columns based on width
                // Assume ~250px min width per card + gaps
                const columnCount = Math.max(1, Math.floor(width / 250));
                const rowCount = Math.ceil(items.length / columnCount);
                const columnWidth = width / columnCount;
                const rowHeight = 450; // Approximated height based on aspect ratio + content

                return (
                    <Grid<{ items: Anime[]; columnCount: number }>
                        columnCount={columnCount}
                        columnWidth={columnWidth}
                        rowCount={rowCount}
                        rowHeight={rowHeight}
                        style={{ height, width }}
                        cellProps={{ items, columnCount }}
                        cellComponent={Cell}
                    />
                );
            }} />
        </div>
    );
};
