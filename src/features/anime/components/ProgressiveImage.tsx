import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackSrc?: string;
}

export const ProgressiveImage: React.FC<ProgressiveImageProps> = ({
    src,
    alt,
    className,
    fallbackSrc = '/placeholder.png', // Default fallback
    ...props
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div className={cn("relative overflow-hidden bg-gray-100 dark:bg-gray-800", className)}>
            {!isLoaded && !hasError && (
                <Skeleton className="absolute inset-0 h-full w-full" />
            )}

            <img
                src={hasError ? fallbackSrc : src}
                alt={alt}
                className={cn(
                    "h-full w-full object-cover transition-opacity duration-500",
                    isLoaded ? "opacity-100" : "opacity-0",
                    className
                )}
                onLoad={() => setIsLoaded(true)}
                onError={() => {
                    setHasError(true);
                    setIsLoaded(true); // Reveal fallback
                }}
                {...props}
            />
        </div>
    );
};
