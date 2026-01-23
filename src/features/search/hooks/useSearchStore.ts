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
                page: 1
            })),
            setViewMode: (viewMode) => set({ viewMode }),
            setPage: (page) => set({ page }),
            resetFilters: () => set({ filters: {}, page: 1 }),
            reset: () => set({ query: '', filters: {}, viewMode: 'grid', page: 1 }),
        }),
        {
            name: 'search-storage',
            partialize: (state) => ({ viewMode: state.viewMode }),
        }
    )
);
