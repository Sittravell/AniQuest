import React, { memo } from 'react';
import { Anime } from '../types';
import { Card, CardContent } from '@/components/ui/card';

interface AnimeCardProps {
    anime: Anime;
    style?: React.CSSProperties; // Required for react-window positioning
}

export const AnimeCard = memo(({ anime, style }: AnimeCardProps) => {
    return (
        <article style={style} className="p-2">
            <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                    {/* Using img tag for simplicity, in Next.js usually use Image component but avoiding Loader complexity for now */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={anime.imageUrl}
                        alt={anime.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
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
        </article>
    );
});

AnimeCard.displayName = 'AnimeCard';
