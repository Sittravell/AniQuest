import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

type ViewMode = 'grid' | 'list';

interface SearchState {
    query: string;
    page: number;
    viewMode: ViewMode;
    setQuery: (query: string) => void;
    setPage: (page: number) => void;
    setViewMode: (mode: ViewMode) => void;
    reset: () => void;
}

export const useSearchStore = create<SearchState>()(
    devtools(
        persist(
            (set) => ({
                query: '',
                page: 1,
                viewMode: 'grid',
                setQuery: (query) => set({ query, page: 1 }), // Reset page on new search
                setPage: (page) => set({ page }),
                setViewMode: (viewMode) => set({ viewMode }),
                reset: () => set({ query: '', page: 1 }),
            }),
            {
                name: 'search-storage',
                partialize: (state) => ({ viewMode: state.viewMode }), // Only persist viewMode
            }
        ),
        { name: 'SearchStore' }
    )
);
