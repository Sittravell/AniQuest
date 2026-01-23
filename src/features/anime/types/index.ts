export interface Anime {
    id: number;
    title: string;
    imageUrl: string;
    synopsis: string;
    score: number;
    status: string;
    type: string;
    year: number | null;
}

export interface AnimeDetail extends Anime {
    genres: string[];
    rank: number;
    popularity: number;
    status: string;
    aired: string; // Formatted string
    trailerUrl?: string; // YouTube embed URL
    rating: string;
    episodes: number;
}

export interface AnimeFilters {
    type?: 'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music';
    status?: 'airing' | 'complete' | 'upcoming';
    rating?: 'g' | 'pg' | 'pg13' | 'r17' | 'r' | 'rx';
    order_by?: 'popularity' | 'score' | 'title' | 'start_date' | 'end_date' | 'episodes';
    sort?: 'desc' | 'asc';
    genres?: string;
}

// Raw response from Jikan API
export interface JikanAnimeResource {
    mal_id: number;
    title: string;
    images: {
        jpg: {
            image_url: string;
            large_image_url: string;
        };
    };
    synopsis: string;
    score: number;
    // Extended fields for details
    genres: { name: string }[];
    rank: number;
    popularity: number;
    status: string;
    aired: { string: string };
    trailer: { embed_url: string };
    rating: string;
    episodes: number;
    type: string;
    year: number;
}

export interface JikanResponse<T> {
    data: T;
    pagination: {
        last_visible_page: number;
        has_next_page: boolean;
        current_page: number;
    };
}
