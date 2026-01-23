import { useInfiniteQuery, InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query';
import { animeService } from '@/features/anime/api/services';
import { Anime, AnimeFilters } from '@/features/anime/types';
import { JikanResponse } from '../types';

type AnimePage = {
    data: Anime[];
    pagination: JikanResponse<unknown>['pagination'];
};

export const useInfiniteAnimeSearch = (query: string, filters?: AnimeFilters): UseInfiniteQueryResult<InfiniteData<AnimePage>, Error> => {
    return useInfiniteQuery({
        queryKey: ['anime', 'infinite', query, filters], // Distinct key from 'anime' simple search
        queryFn: async ({ pageParam = 1 }: { pageParam?: number }) => {
            return animeService.searchAnimeWithPagination(query, pageParam, filters);
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.pagination.has_next_page) {
                return lastPage.pagination.current_page + 1;
            }
            return undefined;
        },
        enabled: !!query,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
};
