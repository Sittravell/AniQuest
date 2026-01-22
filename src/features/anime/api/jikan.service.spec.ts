import { JikanService } from './jikan.service';
import { IApiClient } from '@/lib/api/types';
import { AnimeDetail, JikanResponse, JikanAnimeResource } from '../types';

describe('JikanService', () => {
    let service: JikanService;
    let mockClient: jest.Mocked<IApiClient>;

    beforeEach(() => {
        mockClient = {
            get: jest.fn(),
        };
        service = new JikanService(mockClient);
    });

    describe('getAnimeById', () => {
        it('should fetch anime details and map correctly', async () => {
            const mockResponse: JikanResponse<JikanAnimeResource> = {
                data: {
                    mal_id: 1,
                    title: 'Bebop',
                    images: { jpg: { image_url: 'img.jpg', large_image_url: 'large.jpg' } },
                    synopsis: 'Space adventures',
                    score: 9.8,
                    genres: [{ name: 'Action' }, { name: 'Sci-Fi' }],
                    rank: 1,
                    popularity: 5,
                    status: 'Finished Airing',
                    aired: { string: '1998 to 1999' },
                    trailer: { embed_url: 'http://youtube.com/embed/xyz' },
                    rating: 'R - 17+',
                    episodes: 26
                },
                pagination: { last_visible_page: 1, has_next_page: false, current_page: 1 }
            };

            mockClient.get.mockResolvedValue({
                data: mockResponse,
                status: 200
            });

            const result = await service.getAnimeById(1);

            expect(mockClient.get).toHaveBeenCalledWith('/anime/1/full');
            expect(result).toEqual({
                id: 1,
                title: 'Bebop',
                imageUrl: 'large.jpg',
                synopsis: 'Space adventures',
                score: 9.8,
                genres: ['Action', 'Sci-Fi'],
                rank: 1,
                popularity: 5,
                status: 'Finished Airing',
                aired: '1998 to 1999',
                trailerUrl: 'http://youtube.com/embed/xyz',
                rating: 'R - 17+',
                episodes: 26
            });
        });

        it('should handle errors gracefully', async () => {
            mockClient.get.mockRejectedValue(new Error('API Error'));
            await expect(service.getAnimeById(999)).rejects.toThrow('API Error');
        });
    });
});
