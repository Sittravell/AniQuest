import { Anime } from '@/features/anime/types';

export interface IStorageService {
    getFavorites(): Promise<Anime[]>;
    saveFavorite(anime: Anime): Promise<void>;
    removeFavorite(id: number): Promise<void>;
}

const STORAGE_KEY = 'aniquest_favorites_v1';

export class LocalStorageService implements IStorageService {
    async getFavorites(): Promise<Anime[]> {
        return new Promise((resolve) => {
            try {
                const item = localStorage.getItem(STORAGE_KEY);
                const favorites = item ? JSON.parse(item) : [];
                resolve(favorites);
            } catch (error) {
                console.error('Error reading from storage', error);
                resolve([]);
            }
        });
    }

    async saveFavorite(anime: Anime): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const item = localStorage.getItem(STORAGE_KEY);
                const favorites: Anime[] = item ? JSON.parse(item) : [];

                // Avoid duplicates
                if (!favorites.some(f => f.id === anime.id)) {
                    favorites.push(anime);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
                }
                resolve();
            } catch (error) {
                console.error('Error saving to storage', error);
                reject(error);
            }
        });
    }

    async removeFavorite(id: number): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const item = localStorage.getItem(STORAGE_KEY);
                let favorites: Anime[] = item ? JSON.parse(item) : [];

                favorites = favorites.filter(f => f.id !== id);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
                resolve();
            } catch (error) {
                console.error('Error removing from storage', error);
                reject(error);
            }
        });
    }
}

export const storageService = new LocalStorageService();
