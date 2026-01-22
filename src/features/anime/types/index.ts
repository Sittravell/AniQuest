export interface Anime {
    id: number;
    title: string;
    imageUrl: string;
    synopsis: string;
    score: number;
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
}

export interface JikanResponse<T> {
    data: T;
    pagination: {
        last_visible_page: number;
        has_next_page: boolean;
        current_page: number;
    };
}
