import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { JikanService } from '@/features/anime/api/jikan.service';
import { AnimeDetail } from '@/features/anime/types';
import { FetchApiClient } from '@/lib/api/client';

// Singleton service instance for this hook
// In a larger app, this would be injected via Context or a DI container
const client = new FetchApiClient('https://api.jikan.moe/v4');
const animeService = new JikanService(client);

export const useAnimeDetail = (id: number): UseQueryResult<AnimeDetail, Error> => {
    return useQuery({
        queryKey: ['anime', 'detail', id],
        queryFn: () => animeService.getAnimeById(id),
        enabled: !!id,
        staleTime: 1000 * 60 * 30, // 30 minutes cache for details
        retry: 1,
    });
};
