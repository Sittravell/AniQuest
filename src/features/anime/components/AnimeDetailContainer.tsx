'use client';

import React from 'react';
import { useAnimeDetail } from '../hooks/useAnimeDetail';
import { AnimeDetailView } from './AnimeDetailView';
import { Skeleton } from '@/components/ui/skeleton';

interface AnimeDetailContainerProps {
    id: number;
}

export const AnimeDetailContainer: React.FC<AnimeDetailContainerProps> = ({ id }) => {
    const { data: anime, isLoading, isError, error } = useAnimeDetail(id);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1 space-y-6">
                        <Skeleton className="w-full aspect-[2/3] rounded-xl" />
                        <Skeleton className="w-full h-48 rounded-xl" />
                    </div>
                    <div className="md:col-span-2 space-y-6">
                        <Skeleton className="w-3/4 h-10 mb-2" />
                        <Skeleton className="w-1/4 h-6 mb-4" />
                        <Skeleton className="w-full h-32" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h2 className="text-2xl font-bold text-red-500 mb-4">Error loading anime details</h2>
                <p className="text-gray-600 dark:text-gray-400">{error?.message || 'Something went wrong.'}</p>
            </div>
        );
    }

    if (!anime) {
        return null; // Should not happen if success is true
    }

    return <AnimeDetailView anime={anime} />;
};
