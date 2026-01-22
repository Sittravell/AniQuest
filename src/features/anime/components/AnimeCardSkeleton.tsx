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
                <CardContent className="p-4 space-y-2">
                    {/* Title Skeleton */}
                    <Skeleton className="h-6 w-3/4" />

                    {/* Synopsis Skeleton (multiple lines) */}
                    <div className="space-y-1">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-4/6" />
                    </div>

                    {/* Score/Footer Skeleton */}
                    <div className="mt-4 flex items-center justify-between pt-2">
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                </CardContent>
            </Card>
        </article>
    );
};
