import { AnimeListContainer } from '@/features/anime/components/AnimeList/Container';
import { SearchContainer } from '@/features/search/components/SearchBar/SearchContainer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      {/* 
        Semantic HTML: Main Content Area 
        Accessibility: Level 1 Heading for the page title.
      */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Anime Explore
            </h1>
            <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Discover your favorite anime with the Jikan API
            </p>
          </header>

          <SearchContainer />

          {/* 
             Container Integration: 
             - Handles state connection (Zustand + React Query)
             - Handles Presentation (Virtualized List)
          */}
          <AnimeListContainer />
        </div>
      </main>
    </div>
  );
}
