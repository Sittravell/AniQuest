import { useQuery, keepPreviousData, UseQueryResult } from '@tanstack/react-query';
import { JikanService } from '@/features/anime/api/jikan.service';
import { Anime } from '@/features/anime/types';
import { FetchApiClient } from '@/lib/api/client';

const client = new FetchApiClient('https://api.jikan.moe/v4');
const animeService = new JikanService(client);

export const useAnimeSearch = (query: string, page: number): UseQueryResult<Anime[], Error> => {
    return useQuery({
        queryKey: ['anime', query, page],
        queryFn: async () => {

            return animeService.searchAnime(query, page);
        },
        enabled: !!query,
        staleTime: 1000 * 60 * 5,
        placeholderData: keepPreviousData,
    });
};
