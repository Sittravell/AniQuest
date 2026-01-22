'use client';

import React, { useEffect } from 'react';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { AnimeCard } from '@/features/anime/components/AnimeCard';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { AnimeDetailContainer } from '@/features/anime/components/AnimeDetailContainer';

export const FavoritesView = () => {
    const { items, isLoading, loadFavorites } = useFavoritesStore();

    useEffect(() => {
        loadFavorites();
    }, [loadFavorites]);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">My Favorites</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden">
                            <Skeleton className="w-full h-full" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[50vh] text-center">
                <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-full mb-6">
                    <svg className="w-16 h-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
                    Start exploring and add some anime to your collection! They will appear here even when you are offline.
                </p>
                <Link
                    href="/anime"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                    Explore Anime
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">My Favorites ({items.length})</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {items.map(anime => (
                    <div key={anime.id} className="h-full">
                        <AnimeCard anime={anime} />
                    </div>
                ))}
            </div>
        </div>
    );
};
