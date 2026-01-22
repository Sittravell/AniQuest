import { render, screen } from '@testing-library/react';
import Page from './page';

// Mock the container component to isolate the page logic and avoid QueryClient errors in this unit test
jest.mock('@/features/anime/components/AnimeList/Container', () => ({
  AnimeListContainer: () => <div data-testid="anime-list-container">Anime List Container</div>,
}));

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Page />);
    const heading = screen.getByRole('heading', { level: 1, name: /anime explore/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders the AnimeListContainer', () => {
    render(<Page />);
    const container = screen.getByTestId('anime-list-container');
    expect(container).toBeInTheDocument();
  });

  it('renders with correct semantic structure', () => {
    render(<Page />);
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });
});
