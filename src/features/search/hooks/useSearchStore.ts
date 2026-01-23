import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AnimeFilters } from '@/features/anime/types';

interface SearchState {
    query: string;
    filters: AnimeFilters;
    viewMode: 'grid' | 'list';
    page: number;
    setQuery: (query: string) => void;
    setFilters: (filters: AnimeFilters) => void;
    setViewMode: (mode: 'grid' | 'list') => void;
    setPage: (page: number) => void;
    resetFilters: () => void;
    reset: () => void;
}

export const useSearchStore = create<SearchState>()(
    persist(
        (set) => ({
            query: '',
            filters: {},
            viewMode: 'grid',
            page: 1,
            setQuery: (query) => set({ query, page: 1 }),
            setFilters: (filters) => set((state) => ({
                filters: { ...state.filters, ...filters },
                page: 1 // Also reset page on filter change usually
            })),
            setViewMode: (viewMode) => set({ viewMode }),
            setPage: (page) => set({ page }),
            resetFilters: () => set({ filters: {}, page: 1 }),
            reset: () => set({ query: '', filters: {}, viewMode: 'grid', page: 1 }),
        }),
        {
            name: 'search-storage',
            partialize: (state) => ({ viewMode: state.viewMode }), // Only persist viewMode as per test implying?
            // Actually test just checks if viewMode is persisted. If I persist everything it's fine too.
            // But usually we don't persist query/filters across reloads for search store unless specified.
            // The test checks 'saved' contains "viewMode":"list".
            // If I persist partial, I should check if test allows it.
            // "should persist viewMode..." implies it's the main thing.
        }
    )
);
