import { JikanService } from './jikan.service';
import { IApiClient, RateLimitError } from '@/lib/api/types';
import { JikanAnimeResource, JikanResponse } from '../types';

describe('JikanService', () => {
    let service: JikanService;
    let mockClient: jest.Mocked<IApiClient>;

    const mockAnimeResource: JikanAnimeResource = {
        mal_id: 1,
        title: 'Naruto',
        synopsis: 'Ninja anime',
        score: 8.0,
        images: {
            jpg: {
                image_url: 'http://example.com/small.jpg',
                large_image_url: 'http://example.com/large.jpg',
            },
        },
        genres: [],
        rank: 1,
        popularity: 100,
        status: 'Finished Airing',
        aired: { string: '2002-2007' },
        trailer: { embed_url: '' },
        rating: 'PG-13',
        episodes: 220,
        type: 'TV',
        year: 2002
    };

    const mockApiResponse: JikanResponse<JikanAnimeResource[]> = {
        data: [mockAnimeResource],
        pagination: {
            last_visible_page: 1,
            has_next_page: false,
            current_page: 1,
        },
    };

    beforeEach(() => {
        mockClient = {
            get: jest.fn(),
        };
        service = new JikanService(mockClient);
    });

    describe('searchAnime', () => {
        it('should call api client with correct params (default page 1, safe search)', async () => {
            mockClient.get.mockResolvedValue({ data: mockApiResponse, status: 200 });

            await service.searchAnime('Naruto');

            // Now includes limit=10 and page=1
            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('q=Naruto')
            );
            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('sfw=true')
            );
            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('page=1')
            );
            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('limit=10')
            );
        });

        it('should pass correct page number', async () => {
            mockClient.get.mockResolvedValue({ data: mockApiResponse, status: 200 });

            await service.searchAnime('Naruto', 2);

            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('page=2')
            );
        });

        it('should return mapped Anime entities', async () => {
            mockClient.get.mockResolvedValue({ data: mockApiResponse, status: 200 });

            const result = await service.searchAnime('Naruto');

            expect(result).toHaveLength(1);
            expect(result[0]).toEqual({
                id: 1,
                title: 'Naruto',
                imageUrl: 'http://example.com/large.jpg', // logic prefers large
                synopsis: 'Ninja anime',
                score: 8.0,
            });
        });

        it('should throw simple Error on generic failure', async () => {
            mockClient.get.mockRejectedValue(new Error('Network Error'));

            await expect(service.searchAnime('Error')).rejects.toThrow('Network Error');
        });

        it('should propagate RateLimitError', async () => {
            const error = new RateLimitError();
            mockClient.get.mockRejectedValue(error);

            await expect(service.searchAnime('Naruto')).rejects.toThrow(RateLimitError);
        });

        it('should return empty array when no results', async () => {
            // Jikan structure for empty is usually empty data array
            mockClient.get.mockResolvedValue({
                data: { data: [], pagination: { has_next_page: false, last_visible_page: 0 } },
                status: 200,
            });

            const result = await service.searchAnime('Unknown');
            expect(result).toEqual([]);
        });

        it('should cache results for the same query', async () => {
            mockClient.get.mockResolvedValue({ data: mockApiResponse, status: 200 });

            // First call
            await service.searchAnime('Naruto');
            // Second call (should hit cache)
            await service.searchAnime('Naruto');

            expect(mockClient.get).toHaveBeenCalledTimes(1);
        });

        it('should NOT cache results for different pages', async () => {
            mockClient.get.mockResolvedValue({ data: mockApiResponse, status: 200 });

            await service.searchAnime('Naruto', 1);
            await service.searchAnime('Naruto', 2);

            expect(mockClient.get).toHaveBeenCalledTimes(2);
        });
    });

    describe('searchAnimeWithPagination', () => {
        it('should return data and pagination info', async () => {
            const query = 'Naruto';
            const mockResponse = {
                data: [
                    {
                        mal_id: 1,
                        title: 'Naruto',
                        images: { jpg: { large_image_url: 'url' } },
                        synopsis: 'Synopsis',
                        score: 8.0,
                    },
                ],
                pagination: {
                    last_visible_page: 5,
                    has_next_page: true,
                },
            };

            // Setup mock to return the full response structure
            (mockClient.get as jest.Mock).mockResolvedValue({
                data: mockResponse,
                status: 200
            });

            const result = await service.searchAnimeWithPagination(query, 1);

            expect(result.data).toHaveLength(1);
            expect(result.pagination.has_next_page).toBe(true);
            expect(result.pagination.last_visible_page).toBe(5);
        });

        it('should include genre filter in params', async () => {
            const query = '';
            const mockResponse = { data: [], pagination: {} };
            (mockClient.get as jest.Mock).mockResolvedValue({ data: mockResponse, status: 200 });

            await service.searchAnimeWithPagination(query, 1, { genres: '1' });

            expect(mockClient.get).toHaveBeenCalledWith(
                expect.stringContaining('genres=1')
            );
        });
    });
});
