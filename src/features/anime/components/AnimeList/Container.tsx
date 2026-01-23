'use client';

import React from 'react';
import { useInfiniteAnimeSearch } from '../../hooks/useInfiniteAnimeSearch';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { AnimeList } from './View';
import { Anime } from '../../types';

const EMPTY_LIST: Anime[] = [];

export const AnimeListContainer: React.FC = () => {
    const { query, filters } = useSearchStore();

    // Fetch data using infinite query
    const {
        data,
        isLoading,
        isError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        fetchStatus,
        error
    } = useInfiniteAnimeSearch(query, filters);

    // Flatten pages into a single items array
    const items = data?.pages.flatMap((page) => page.data) || EMPTY_LIST;

    // Specific Loading Check: 
    // If loading for the first time or completely reloading -> isLoading
    // If verifying previously: isRefetching? 
    // Simple UX: Pass isLoading directly.

    return (
        <div className="container mx-auto p-4">
            <AnimeList
                items={items}
                isLoading={isLoading && fetchStatus !== 'idle'}
                isError={isError}
                hasNextPage={hasNextPage}
                isFetchingNextPage={isFetchingNextPage}
                fetchNextPage={fetchNextPage}
                error={error}
            />
        </div>
    );
};
