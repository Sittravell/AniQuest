'use client';

import { AnimeListContainer } from '@/features/anime/components/AnimeList/Container';
import { SearchContainer } from '@/features/search/components/SearchBar/SearchContainer';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { clsx } from 'clsx';
import { useEffect, useState } from 'react';

export default function Home() {
  const query = useSearchStore((state) => state.query);
  const [mounted, setMounted] = useState(false);
  const [hasSearchBefore, setHasSearchBefore] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (query.length > 0 && !hasSearchBefore) {
      setHasSearchBefore(true);
    }
  }, [query, hasSearchBefore]);

  // Avoid hydration mismatch by waiting for mount
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className={clsx(
        "flex flex-col items-center",
      )}>
        <div className={clsx(
          "container mx-auto px-4 py-8 w-full max-w-7xl transition-all duration-500 ease-in-out",
          hasSearchBefore ? "mt-0" : "mt-40"
        )}>

          {/* Header Section: Fades out when searching */}
          <header className={clsx(
            "text-center transition-all duration-500 ease-in-out overflow-hidden",
            hasSearchBefore ? "max-h-0 opacity-0 mb-0" : "max-h-40 opacity-100 mb-8"
          )}>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              AniQuest
            </h1>
            <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Discover your favorite anime
            </p>
          </header>

          {/* Search Section: Moves to top */}
          <div className={clsx(
            "bg-transparent transition-all duration-500 w-full",
            !hasSearchBefore && "max-w-2xl mx-auto"
          )}>
            <SearchContainer />
          </div>

          {/* Content Section: Fades in */}
          <div className={clsx(
            "transition-all duration-500 delay-100",
            hasSearchBefore ? "opacity-100 translate-y-0 mt-6" : "opacity-0 translate-y-10 h-0 overflow-hidden"
          )}>
            <AnimeListContainer />
          </div>

        </div>
      </main>
    </div>
  );
}
