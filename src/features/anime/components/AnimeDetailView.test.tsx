import { render, screen } from '@testing-library/react';
import { AnimeDetailView } from './AnimeDetailView';
import { AnimeDetail } from '../types';

const mockAnime: AnimeDetail = {
    id: 1,
    title: 'Cowboy Bebop',
    imageUrl: 'bebop.jpg',
    synopsis: 'Space cowboys.',
    score: 9.8,
    genres: ['Action', 'Sci-Fi'],
    rank: 1,
    popularity: 5,
    status: 'Finished Airing',
    aired: '1998 to 1999',
    trailerUrl: 'https://youtube.com/embed/xyz',
    rating: 'R - 17+',
    episodes: 26
};

describe('AnimeDetailView', () => {
    it('renders anime details correctly', () => {
        render(<AnimeDetailView anime={mockAnime} />);

        expect(screen.getByText('Cowboy Bebop')).toBeInTheDocument();
        expect(screen.getByText('Space cowboys.')).toBeInTheDocument();
        expect(screen.getByText('Score')).toBeInTheDocument();
        expect(screen.getByText('9.8')).toBeInTheDocument();
        expect(screen.getByText('Rank')).toBeInTheDocument();
        expect(screen.getByText('#1')).toBeInTheDocument();
        expect(screen.getByText('Popularity')).toBeInTheDocument();
        expect(screen.getByText('#5')).toBeInTheDocument();
        expect(screen.getByText('Status')).toBeInTheDocument();
        expect(screen.getByText('Finished Airing')).toBeInTheDocument();
        expect(screen.getByText('Action')).toBeInTheDocument();
        expect(screen.getByText('Sci-Fi')).toBeInTheDocument();
        expect(screen.getByRole('img', { name: 'Cowboy Bebop' })).toHaveAttribute('src', 'bebop.jpg');
    });

    it('renders trailer if available', () => {
        render(<AnimeDetailView anime={mockAnime} />);
        const iframe = screen.getByTitle('Cowboy Bebop Trailer');
        expect(iframe).toBeInTheDocument();
        expect(iframe).toHaveAttribute('src', 'https://youtube.com/embed/xyz');
    });

    it('does not render trailer if not available', () => {
        const noTrailer = { ...mockAnime, trailerUrl: undefined };
        render(<AnimeDetailView anime={noTrailer} />);
        expect(screen.queryByTitle(/Trailer/)).not.toBeInTheDocument();
    });
});
