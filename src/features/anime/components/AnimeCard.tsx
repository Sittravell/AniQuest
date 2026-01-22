import React, { memo } from 'react';
import Link from 'next/link';
import { Anime } from '../types';
import { Card, CardContent } from '@/components/ui/card';

import { ProgressiveImage } from './ProgressiveImage';

interface AnimeCardProps {
    anime: Anime;
    style?: React.CSSProperties; // Required for react-window positioning
}

export const AnimeCard = memo(({ anime, style }: AnimeCardProps) => {
    return (
        <article style={style} className="p-2">
            <Link href={`/anime/${anime.id}`} className="block h-full">
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <div className="relative aspect-[3/4] w-full overflow-hidden flex items-center justify-center">
                        <ProgressiveImage
                            src={anime.imageUrl}
                            alt={anime.title}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                    </div>
                    <CardContent className="p-4">
                        <h3 className="line-clamp-1 text-lg font-semibold" title={anime.title}>
                            {anime.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm text-gray-500">
                            {anime.synopsis || 'No synopsis available.'}
                        </p>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-sm font-medium text-blue-600">
                                Score: {anime.score || 'N/A'}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </Link>
        </article>
    );
});

AnimeCard.displayName = 'AnimeCard';
