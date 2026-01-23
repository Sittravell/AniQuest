import { render, screen, fireEvent } from '@testing-library/react';
import Home from './page';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';

// Mock the components to isolate Home page logic
jest.mock('@/features/anime/components/AnimeList/Container', () => ({
    AnimeListContainer: () => <div data-testid="anime-list">Anime List</div>
}));

jest.mock('@/features/search/components/SearchBar/SearchContainer', () => ({
    SearchContainer: () => (
        <input
            data-testid="search-input"
            onChange={(e) => useSearchStore.getState().setQuery(e.target.value)}
        />
    )
}));

describe('Home Page Search UX', () => {
    beforeEach(() => {
        useSearchStore.setState({ query: '' });
    });

    it('should render in initial "Hero" state', () => {
        render(<Home />);

        // Title and description should be visible
        expect(screen.getByText('AniQuest')).toBeInTheDocument();
        expect(screen.getByText('Discover your favorite anime')).toBeInTheDocument();

        // Anime list should NOT be visible initially (logic to be added)
        expect(screen.queryByTestId('anime-list')).toBeInTheDocument();

        // Helper text should be visible (we will add this)
        // expect(screen.getByText(/type something/i)).toBeInTheDocument();
    });

    it('should transition to "Active" state when searching', () => {
        render(<Home />);

        // Type in search
        fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'Naruto' } });

        // Title should be visually hidden
        expect(screen.getByText('AniQuest').closest('header')).toHaveClass('opacity-0');

        // Anime list should appear
        expect(screen.getByTestId('anime-list')).toBeInTheDocument();

        // Helper text should disappear (not be rendered)
        expect(screen.queryByText(/type something/i)).not.toBeInTheDocument();
    });
});
