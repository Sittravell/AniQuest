'use client';

import React from 'react';
import { useAnimeSearch } from '../../hooks/useAnimeSearch';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { AnimeList } from './View';
import { Anime } from '../../types';

const EMPTY_LIST: Anime[] = [];

export const AnimeListContainer: React.FC = () => {
    const { query, page } = useSearchStore();

    // Fetch data
    const { data, isLoading, isError, status, fetchStatus } = useAnimeSearch(query, page);

    // TanStack Query v5 logic:
    // isPending = true if no data and fetching
    // isLoading = strictly loading state (first fetch)
    // Let's rely on isLoading for skeleton and isError for error.
    // Note: if query is empty, hook is disabled. We might want to show empty or onboarding?
    // Our View has "No results", which fits empty array. 
    // If query is empty, hook returns undefined/pending? 
    // In v5, if enabled: false, status is 'pending' but fetchStatus is 'idle'.
    // We can treat !query as "No results" or a specific "Search for something" state.
    // Ideally, if data is undefined, pass [].

    // Optimization: Stable reference for empty list to prevent unnecessary re-renders in View
    const items = data || EMPTY_LIST;

    // Specific Loading Check: 
    // If loading for the first time or completely reloading -> isLoading
    // If verifying previously: isRefetching? 
    // Simple UX: Pass isLoading directly.

    return (
        <div className="container mx-auto p-4">
            <AnimeList
                items={items}
                isLoading={isLoading && fetchStatus !== 'idle'} // Only show loader if actually fetching
                isError={isError}
            />
        </div>
    );
};
