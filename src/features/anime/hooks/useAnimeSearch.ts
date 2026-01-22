import { useQuery, keepPreviousData, UseQueryResult } from '@tanstack/react-query';
import { JikanService } from '@/features/anime/api/jikan.service';
import { Anime } from '@/features/anime/types';
import { FetchApiClient } from '@/lib/api/client';

// Singleton service instance
const client = new FetchApiClient('https://api.jikan.moe/v4');
// Note: In a real app we might inject this or use a context, 
// but for this scope a module-level singleton is fine and testable via mocks.
const animeService = new JikanService(client);

export const useAnimeSearch = (query: string, page: number): UseQueryResult<Anime[], Error> => {
    return useQuery({
        queryKey: ['anime', query, page],
        queryFn: async () => {
            // Ideally we check query existence before calling, but 'enabled' handles it for the hook.
            // Double check inside fn for type safety if needed.
            return animeService.searchAnime(query, page);
        },
        enabled: !!query, // Only fetch if query is present
        staleTime: 1000 * 60 * 5, // 5 minutes
        placeholderData: keepPreviousData, // Smooth pagination
    });
};
