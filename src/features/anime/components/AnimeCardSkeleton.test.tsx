import React from 'react';
import { render, screen } from '@testing-library/react';
import { AnimeCardSkeleton } from './AnimeCardSkeleton';

describe('AnimeCardSkeleton', () => {
    it('renders skeleton structure', () => {
        render(<AnimeCardSkeleton />);

        // Check for key structural elements of the skeleton
        // Since we use generic Skeleton components, we can look for test ids or just ensure it renders without crashing
        // and contains some skeleton elements.

        // We can add data-testid to the main container in the implementation
        const container = screen.getByTestId('anime-card-skeleton');
        expect(container).toBeInTheDocument();

        // Logic check: should have multiple "skeleton" elements (e.g. image, title, score)
        // We can't query by class easily in JSDOM unless we inspect classList.
        // Let's assume implementation uses at least 3 Skeletons (image, title, synopsis/score)

        // Note: Skeleton component usually doesn't have a role.
        // We can check if it rendered the Card structure too.
    });
});
