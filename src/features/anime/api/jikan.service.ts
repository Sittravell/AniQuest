import { IApiClient } from '@/lib/api/types';
import { Anime, AnimeDetail, AnimeFilters } from '../types';
import { MemoryCache } from '@/lib/cache/memory-cache';
import { JikanResponse, JikanAnimeResource } from '../types';

export class JikanService {
    private client: IApiClient;
    private cache: MemoryCache;
    private readonly BASE_URL = 'https://api.jikan.moe/v4';
    private readonly CACHE_TTL = 300;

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
            sfw: 'true',
            limit: '10'
        });

        try {


            const endpoint = `/anime?${params.toString()}`;
            const response = await this.client.get<JikanResponse<JikanAnimeResource[]>>(endpoint);

            const data = response.data.data || [];
            const mapped = data.map(this.mapToEntity);

            this.cache.set(cacheKey, mapped, this.CACHE_TTL);
            return mapped;

        } catch (error) {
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
