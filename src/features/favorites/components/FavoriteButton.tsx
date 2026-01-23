'use client';

import React from 'react';
import { Anime } from '@/features/anime/types';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
    anime: Anime;
    className?: string;
    iconSize?: number;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({ anime, className, iconSize = 24 }) => {
    const isFavorite = useFavoritesStore(state => state.isFavorite(anime.id));
    const toggleFavorite = useFavoritesStore(state => state.toggleFavorite);

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(anime);
    };

    return (
        <button
            onClick={handleClick}
            className={cn(
                "p-1 rounded-full transition-all duration-300 transform active:scale-90 hover:bg-black/10 focus:outline-none",
                className
            )}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
            <svg
                width={iconSize}
                height={iconSize}
                viewBox="0 0 24 24"
                fill={isFavorite ? "#ef4444" : "none"}
                stroke={isFavorite ? "#ef4444" : "currentColor"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn("transition-colors duration-300", isFavorite ? "text-red-500" : "text-white drop-shadow-md")}
            >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        </button>
    );
};
