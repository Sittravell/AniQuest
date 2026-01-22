import { useFavoritesStore } from './useFavoritesStore';
import { storageService } from '../services/storage.service';
import { Anime } from '@/features/anime/types';

// Mock storage service
jest.mock('../services/storage.service');

const mockAnime: Anime = {
    id: 1,
    title: 'Test Anime',
    imageUrl: 'test.jpg',
    synopsis: 'Test Synopsis',
    score: 9.0
};

describe('useFavoritesStore', () => {
    beforeEach(() => {
        useFavoritesStore.setState({ items: [], isLoading: false, error: null });
        jest.clearAllMocks();
    });

    it('should add a favorite optimistically', async () => {
        (storageService.saveFavorite as jest.Mock).mockResolvedValue(undefined);

        const { toggleFavorite } = useFavoritesStore.getState();

        // Action
        await toggleFavorite(mockAnime);

        // Assert State
        expect(useFavoritesStore.getState().items).toHaveLength(1);
        expect(useFavoritesStore.getState().items[0]).toEqual(mockAnime);

        // Assert Persistence Logic called
        expect(storageService.saveFavorite).toHaveBeenCalledWith(mockAnime);
    });

    it('should remove a favorite optimistically', async () => {
        useFavoritesStore.setState({ items: [mockAnime] });
        (storageService.removeFavorite as jest.Mock).mockResolvedValue(undefined);

        const { toggleFavorite } = useFavoritesStore.getState();

        await toggleFavorite(mockAnime);

        expect(useFavoritesStore.getState().items).toHaveLength(0);
        expect(storageService.removeFavorite).toHaveBeenCalledWith(mockAnime.id);
    });

    it('should rollback on error', async () => {
        (storageService.saveFavorite as jest.Mock).mockRejectedValue(new Error('Storage Error'));

        const { toggleFavorite } = useFavoritesStore.getState();

        await toggleFavorite(mockAnime);

        // Should return to empty state
        expect(useFavoritesStore.getState().items).toHaveLength(0);
        expect(useFavoritesStore.getState().error).toBe('Failed to update favorite');
    });

    it('should return correct isFavorite status', () => {
        useFavoritesStore.setState({ items: [mockAnime] });
        const { isFavorite } = useFavoritesStore.getState();

        expect(isFavorite(1)).toBe(true);
        expect(isFavorite(999)).toBe(false);
    });
});
