import { create } from 'zustand';
import { Anime } from '@/features/anime/types';
import { storageService } from '../services/storage.service';

interface FavoritesState {
    items: Anime[];
    isLoading: boolean;
    error: string | null;

    // Actions
    loadFavorites: () => Promise<void>;
    toggleFavorite: (anime: Anime) => Promise<void>;
    isFavorite: (id: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
    items: [],
    isLoading: true,
    error: null,

    loadFavorites: async () => {
        set({ isLoading: true, error: null });
        try {
            const items = await storageService.getFavorites();
            set({ items, isLoading: false });
        } catch (error) {
            set({ error: 'Failed to load favorites', isLoading: false });
        }
    },

    toggleFavorite: async (anime: Anime) => {
        const { items } = get();
        const exists = items.some(i => i.id === anime.id);

        // Optimistic Update
        let newItems: Anime[];
        if (exists) {
            newItems = items.filter(i => i.id !== anime.id);
        } else {
            newItems = [...items, anime];
        }

        set({ items: newItems });

        // Async Persistence
        try {
            if (exists) {
                await storageService.removeFavorite(anime.id);
            } else {
                await storageService.saveFavorite(anime);
            }
        } catch (error) {
            // Rollback on error
            set({ items, error: 'Failed to update favorite' });
            console.error(error);
        }
    },

    isFavorite: (id: number) => {
        return get().items.some(i => i.id === id);
    }
}));
