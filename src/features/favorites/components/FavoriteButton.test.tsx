import { render, screen, fireEvent } from '@testing-library/react';
import { FavoriteButton } from './FavoriteButton';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { Anime } from '@/features/anime/types';

// Mock the store
jest.mock('../store/useFavoritesStore');

const mockAnime: Anime = {
    id: 1,
    title: 'Test Anime',
    imageUrl: 'test.jpg',
    synopsis: 'Test Synopsis',
    score: 9.0
};

describe('FavoriteButton', () => {
    let mockToggleFavorite: jest.Mock;
    let mockIsFavorite: jest.Mock;

    beforeEach(() => {
        mockToggleFavorite = jest.fn();
        mockIsFavorite = jest.fn();

        (useFavoritesStore as unknown as jest.Mock).mockImplementation((selector: any) => {
            const state = {
                toggleFavorite: mockToggleFavorite,
                isFavorite: mockIsFavorite
            };
            return selector(state);
        });

        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        mockIsFavorite.mockReturnValue(false);
        render(<FavoriteButton anime={mockAnime} />);
        const button = screen.getByRole('button', { name: /add to favorites/i });
        expect(button).toBeInTheDocument();
    });

    it('shows active state when favorite', () => {
        mockIsFavorite.mockReturnValue(true);
        render(<FavoriteButton anime={mockAnime} />);
        const button = screen.getByRole('button', { name: /remove from favorites/i });
        expect(button).toBeInTheDocument();
        // Check for fill color (implementation detail, but good for visual verification proxy)
        const svg = button.querySelector('svg');
        expect(svg).toHaveAttribute('fill', '#ef4444');
    });

    it('calls toggleFavorite on click', () => {
        mockIsFavorite.mockReturnValue(false);
        render(<FavoriteButton anime={mockAnime} />);
        const button = screen.getByRole('button');

        fireEvent.click(button);

        expect(mockToggleFavorite).toHaveBeenCalledWith(mockAnime);
    });

    it('stops propagation on click', () => {
        mockIsFavorite.mockReturnValue(false);
        const handleClick = jest.fn();
        render(
            <div onClick={handleClick}>
                <FavoriteButton anime={mockAnime} />
            </div>
        );

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(mockToggleFavorite).toHaveBeenCalled();
        expect(handleClick).not.toHaveBeenCalled();
    });
});
