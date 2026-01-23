'use client';

import React from 'react';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { AnimeFilters } from '@/features/anime/types';

export const FilterBar = () => {
    const { filters, setFilters, resetFilters } = useSearchStore();

    const handleFilterChange = (key: keyof AnimeFilters, value: string) => {
        setFilters({ [key]: value } as Pick<AnimeFilters, typeof key>);
    };

    return (
        <div className="flex flex-wrap gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm mb-6 items-center">

            {/* Status Filter */}
            <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                aria-label="Filter: Status"
            >
                <option value="">Status: All</option>
                <option value="airing">Airing</option>
                <option value="complete">Complete</option>
                <option value="upcoming">Upcoming</option>
            </select>

            {/* Type Filter */}
            <select
                value={filters.type || ''}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                aria-label="Filter: Type"
            >
                <option value="">Type: All</option>
                <option value="tv">TV</option>
                <option value="movie">Movie</option>
                <option value="ova">OVA</option>
                <option value="special">Special</option>
            </select>

            {/* Sort Filter */}
            <select
                value={filters.order_by || ''}
                onChange={(e) => handleFilterChange('order_by', e.target.value)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                aria-label="Filter: Sort By"
            >
                <option value="">Sort By: Default</option>
                <option value="score">Score</option>
                <option value="popularity">Popularity</option>
                <option value="start_date">Newest</option>
            </select>

            {/* Genre Filter */}
            <select
                value={filters.genres || ''}
                onChange={(e) => handleFilterChange('genres', e.target.value)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                aria-label="Filter: Genre"
            >
                <option value="">Genre: All</option>
                <option value="1">Action</option>
                <option value="2">Adventure</option>
                <option value="4">Comedy</option>
                <option value="8">Drama</option>
                <option value="10">Fantasy</option>
                <option value="14">Horror</option>
                <option value="7">Mystery</option>
                <option value="22">Romance</option>
                <option value="24">Sci-Fi</option>
                <option value="36">Slice of Life</option>
                <option value="30">Sports</option>
                <option value="37">Supernatural</option>
                <option value="41">Suspense</option>
            </select>

            {/* Order Filter */}
            <select
                value={filters.sort || ''}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                aria-label="Filter: Order"
            >
                <option value="">Order: Default</option>
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
            </select>

            {(filters.status || filters.type || filters.order_by || filters.sort || filters.genres) && (
                <button
                    onClick={resetFilters}
                    className="ml-auto text-sm text-red-500 hover:text-red-600 font-medium"
                >
                    Reset Filters
                </button>
            )}
        </div>
    );
};
