import React, { memo } from 'react';
import Link from 'next/link';
import { Anime } from '../types';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProgressiveImage } from './ProgressiveImage';
import { clsx } from 'clsx';

interface AnimeCardProps {
    anime: Anime;
    style?: React.CSSProperties; // Required for react-window positioning
}

export const AnimeCard = memo(({ anime, style }: AnimeCardProps) => {
    return (
        <article style={style} className="p-2">
            <Link href={`/anime/${anime.id}`} className="block h-full group">
                <Card className="h-full overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 rounded-xl relative">

                    {/* Image Container */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-xl">
                        <ProgressiveImage
                            src={anime.imageUrl}
                            alt={anime.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Gradient Overlay for text readability if needed, though we use card content below */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Status Badge */}
                        <div className="absolute top-2 left-2 z-10">
                            <Badge variant={anime.status === 'Currently Airing' ? 'default' : 'secondary'} className="shadow-md backdrop-blur-md bg-opacity-90">
                                {anime.status === 'Currently Airing' ? 'Airing' : anime.status}
                            </Badge>
                        </div>

                        {/* Score Badge */}
                        {anime.score && (
                            <div className="absolute bottom-2 left-2 z-10">
                                <Badge variant="outline" className="bg-black/50 text-white border-none backdrop-blur-sm">
                                    ★ {anime.score}
                                </Badge>
                            </div>
                        )}

                        {/* Favorite Button (Visible on hover on desktop, always visible on mobile if tailored, but adherence to design: Top Right) */}
                        {/* User asked for button to be clickable from search. We keep it usable. */}
                        <div className="absolute top-2 right-2 z-20 transform transition-transform duration-300 hover:scale-110">
                            <FavoriteButton anime={anime} className="h-8 w-8 hover:bg-white/90 bg-white/70 backdrop-blur-sm shadow-sm" />
                        </div>
                    </div>

                    {/* Compact Content */}
                    <CardContent className="p-3">
                        <h3
                            className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 leading-tight min-h-[2.5em]"
                            title={anime.title}
                        >
                            {anime.title}
                        </h3>
                        <div className="mt-1 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>{anime.type || 'TV'}</span>
                            <span>{anime.year || ''}</span>
                        </div>
                    </CardContent>
                </Card>
            </Link>
        </article>
    );
});

AnimeCard.displayName = 'AnimeCard';
