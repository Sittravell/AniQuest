import { IApiClient } from '@/lib/api/types';
import { Anime, AnimeDetail, AnimeFilters } from '../types';
import { MemoryCache } from '@/lib/cache/memory-cache';
import { JikanResponse, JikanAnimeResource } from '../types';

export class JikanService {
    private client: IApiClient;
    private cache: MemoryCache;
    private readonly BASE_URL = 'https://api.jikan.moe/v4';
    private readonly CACHE_TTL = 300; // 5 minutes

    constructor(client: IApiClient, cache?: MemoryCache) {
        this.client = client;
        this.cache = cache || new MemoryCache();
    }

    async searchAnime(query: string, page: number = 1): Promise<Anime[]> {
        const cacheKey = `search:${query}:${page}`;
        const cached = this.cache.get<Anime[]>(cacheKey);

        if (cached) {
            return cached;
        }

        const params = new URLSearchParams({
            q: query,
            page: page.toString(),
            sfw: 'true', // Safe for work
            limit: '10' // Limit results per page
        });

        try {
            // Note: We don't prepend BASE_URL here because FetchApiClient can accept it, 
            // but if FetchApiClient was initialized empty, we need to handle it.
            // Based on my implementation plan, FetchApiClient takes a base URL. 
            // However, usually we might want to override or append.
            // Let's assume the client might NOT have the base URL, or we append to it.
            // The test initialized FetchApiClient with a base url? No, strict DI.

            // Let's safely assume we pass the full path or relative.
            // If client has baseurl, we pass relative. If not, full.
            // For this implementation effectively, I'll pass the full URL if the client is generic, 
            // or rely on the client's configuration. 
            // Actually, typically the Service consumes a Client that is Pre-configured.
            // But let's look at the test. The test mocks `get`.

            // Let's use relative path and assume Client is configured with BaseURL OR
            // Pass the full URL?
            // Best practice: The Service should know the endpoints. The Client knows the Host.
            // But Jikan might be one of many APIs.
            // Let's treat the IApiClient as a generic HTTP fetcher.
            // I'll assume the client 'base' is effectively empty or I prepend.
            // Actually, looking at my `client.ts`, it processes `baseUrl + endpoint`.
            // So I should pass `/anime`. But I need to make sure the `client` was init with Jikan URL?
            // In the app, I will inject a client with Jikan URL.
            // BUT, checking `jikan.service.ts` before I overthink:
            // private readonly BASE_URL = 'https://api.jikan.moe/v4';
            // If I use that, I should assume the generic client doesn't know about Jikan.
            // Wait, if `FetchApiClient` has a `baseUrl`, and I pass `https://...`, it will duplicate.

            // Let's change the pattern slightly: The Service creates the URL. The Client just fetches.
            // OR, simpler: I rely on dependency injection.
            // The implementation will use `this.client.get('/anime?...')` and assume the client is configured.
            // BUT for safety, since the `BASE_URL` is defined IN the service in my previous skeleton,
            // I should perhaps ignore the internal BASE_URL if the client handles it, OR
            // Configure the client with it.

            // Let's stick to: client is generic. Service knows the specific endpoint.
            // I will assume `client` is pre-configured with the Base URL during DI instantiation in the real app.
            // For the tests, we just check the path passed to `get`.

            const endpoint = `/anime?${params.toString()}`;
            const response = await this.client.get<JikanResponse<JikanAnimeResource[]>>(endpoint);

            const data = response.data.data || [];
            const mapped = data.map(this.mapToEntity);

            this.cache.set(cacheKey, mapped, this.CACHE_TTL);
            return mapped;

        } catch (error) {
            // If it is 404, return empty?
            // Jikan returns 404 if page is out of bounds sometimes.
            // But my test expects errors to be thrown.
            throw error;
        }
    }

    async getAnimeById(id: number): Promise<AnimeDetail> {
        const cacheKey = `anime:${id}`;
        const cached = this.cache.get<AnimeDetail>(cacheKey);

        if (cached) {
            return cached;
        }

        const endpoint = `/anime/${id}/full`;
        const response = await this.client.get<JikanResponse<JikanAnimeResource>>(endpoint);
        const data = response.data.data;

        const mapped: AnimeDetail = {
            id: data.mal_id,
            title: data.title,
            imageUrl: data.images.jpg.large_image_url || data.images.jpg.image_url,
            synopsis: data.synopsis,
            score: data.score,
            genres: data.genres.map(g => g.name),
            rank: data.rank,
            popularity: data.popularity,
            status: data.status,
            aired: data.aired.string,
            trailerUrl: data.trailer.embed_url,
            rating: data.rating,
            episodes: data.episodes,
            type: data.type,
            year: data.year
        };

        this.cache.set(cacheKey, mapped, this.CACHE_TTL);
        return mapped;
    }

    async searchAnimeWithPagination(query: string, page: number = 1, filters?: AnimeFilters): Promise<{ data: Anime[]; pagination: JikanResponse<unknown>['pagination'] }> {
        const cacheKey = `search:v2:${query}:${page}:${JSON.stringify(filters || {})}`;
        // Check cache
        const cached = this.cache.get<{ data: Anime[]; pagination: JikanResponse<unknown>['pagination'] }>(cacheKey);
        if (cached) return cached;

        const params = new URLSearchParams({
            q: query,
            page: page.toString(),
            sfw: 'true',
            limit: '10'
        });

        if (filters) {
            if (filters.type) params.append('type', filters.type);
            if (filters.status) params.append('status', filters.status);
            if (filters.rating) params.append('rating', filters.rating);
            if (filters.order_by) params.append('order_by', filters.order_by);
            if (filters.sort) params.append('sort', filters.sort);
            if (filters.genres) params.append('genres', filters.genres);
        }

        const endpoint = `/anime?${params.toString()}`;
        const response = await this.client.get<JikanResponse<JikanAnimeResource[]>>(endpoint);

        const data = response.data.data || [];
        const mapped = data.map(this.mapToEntity);
        const pagination = response.data.pagination;

        const result = { data: mapped, pagination };
        this.cache.set(cacheKey, result, this.CACHE_TTL);

        return result;
    }

    private mapToEntity(resource: JikanAnimeResource): Anime {
        return {
            id: resource.mal_id,
            title: resource.title,
            imageUrl: resource.images.jpg.large_image_url || resource.images.jpg.image_url,
            synopsis: resource.synopsis,
            score: resource.score,
            status: resource.status,
            type: resource.type,
            year: resource.year,
        };
    }
}
