import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export const AnimeCardSkeleton: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
    return (
        <article style={style} className="p-2" data-testid="anime-card-skeleton">
            <Card className="h-full overflow-hidden">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Skeleton className="h-full w-full" />
                </div>
                <CardContent className="p-3">
                    {/* Title Skeleton */}
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    {/* Metadata Skeleton */}
                    <div className="flex justify-between">
                        <Skeleton className="h-3 w-1/4" />
                        <Skeleton className="h-3 w-1/4" />
                    </div>
                </CardContent>
            </Card>
        </article>
    );
};
