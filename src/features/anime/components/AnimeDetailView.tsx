import React from 'react';
import { AnimeDetail } from '../types';

import { ProgressiveImage } from './ProgressiveImage';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';

interface AnimeDetailViewProps {
    anime: AnimeDetail;
}

export const AnimeDetailView: React.FC<AnimeDetailViewProps> = ({ anime }) => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Poster & Stats */}
                <div className="md:col-span-1 space-y-6">
                    <div className="aspect-[2/3] relative rounded-xl overflow-hidden shadow-2xl">
                        <ProgressiveImage
                            src={anime.imageUrl}
                            alt={anime.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
                        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Score</span>
                            <span className="text-2xl font-bold">{anime.score}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Rank</span>
                            <span className="text-lg">#{anime.rank}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Popularity</span>
                            <span className="text-lg">#{anime.popularity}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Status</span>
                            <span className="text-lg">{anime.status}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2 dark:border-gray-700">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Episodes</span>
                            <span className="text-lg">{anime.episodes || '?'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-gray-600 dark:text-gray-400">Rating</span>
                            <span className="text-lg">{anime.rating}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Info & Synopsis */}
                <div className="md:col-span-2 space-y-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">{anime.title}</h1>
                            <p className="text-gray-500 text-lg">{anime.aired}</p>
                        </div>
                        <FavoriteButton anime={anime} iconSize={32} className="p-3 bg-gray-100 dark:bg-gray-800" />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {anime.genres.map(genre => (
                            <span key={genre} className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm font-medium">
                                {genre}
                            </span>
                        ))}
                    </div>

                    <div className="prose dark:prose-invert max-w-none">
                        <h3 className="text-xl font-bold mb-2">Synopsis</h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                            {anime.synopsis}
                        </p>
                    </div>

                    {anime.trailerUrl && (
                        <div className="pt-6">
                            <h3 className="text-xl font-bold mb-4">Trailer</h3>
                            <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                                <iframe
                                    src={anime.trailerUrl}
                                    title={`${anime.title} Trailer`}
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
