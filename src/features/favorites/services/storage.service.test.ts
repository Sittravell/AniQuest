import { LocalStorageService } from './storage.service';
import { Anime } from '@/features/anime/types';

const mockAnime: Anime = {
    id: 1,
    title: 'Test Anime',
    imageUrl: 'test.jpg',
    synopsis: 'Test Synopsis',
    score: 9.0
};

describe('LocalStorageService', () => {
    let service: LocalStorageService;

    beforeEach(() => {
        service = new LocalStorageService();
        localStorage.clear();
        jest.clearAllMocks();
    });

    it('should save a favorite', async () => {
        await service.saveFavorite(mockAnime);
        const stored = JSON.parse(localStorage.getItem('aniquest_favorites_v1') || '[]');
        expect(stored).toHaveLength(1);
        expect(stored[0]).toEqual(mockAnime);
    });

    it('should not save duplicates', async () => {
        await service.saveFavorite(mockAnime);
        await service.saveFavorite(mockAnime);
        const stored = JSON.parse(localStorage.getItem('aniquest_favorites_v1') || '[]');
        expect(stored).toHaveLength(1);
    });

    it('should retrieve favorites', async () => {
        localStorage.setItem('aniquest_favorites_v1', JSON.stringify([mockAnime]));
        const favorites = await service.getFavorites();
        expect(favorites).toHaveLength(1);
        expect(favorites[0]).toEqual(mockAnime);
    });

    it('should remove a favorite', async () => {
        localStorage.setItem('aniquest_favorites_v1', JSON.stringify([mockAnime]));
        await service.removeFavorite(mockAnime.id);
        const stored = JSON.parse(localStorage.getItem('aniquest_favorites_v1') || '[]');
        expect(stored).toHaveLength(0);
    });

    it('should handle invalid JSON on get', async () => {
        localStorage.setItem('aniquest_favorites_v1', 'invalid json');
        const favorites = await service.getFavorites();
        // Should resolve empty array on error from implementation
        // Actually, JSON.parse might throw. The service implementation catches it.
        expect(favorites).toEqual([]);
    });
});
