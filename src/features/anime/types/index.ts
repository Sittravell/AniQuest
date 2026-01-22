export interface Anime {
    id: number;
    title: string;
    imageUrl: string;
    synopsis: string;
    score: number;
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
}

export interface JikanResponse<T> {
    data: T;
    pagination: {
        last_visible_page: number;
        has_next_page: boolean;
        current_page: number;
    };
}
