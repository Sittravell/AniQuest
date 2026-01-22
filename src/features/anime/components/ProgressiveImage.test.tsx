import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ProgressiveImage } from './ProgressiveImage';

describe('ProgressiveImage', () => {
    const src = 'test.jpg';
    const alt = 'Test Image';
    const placeholderColor = '#f0f0f0';

    it('renders placeholder initially', () => {
        render(<ProgressiveImage src={src} alt={alt} />);
        const img = screen.getByRole('img');
        expect(img).toHaveClass('opacity-0'); // Initially hidden/loading
    });

    it('reveals image on load', () => {
        render(<ProgressiveImage src={src} alt={alt} />);
        const img = screen.getByRole('img');

        fireEvent.load(img);

        expect(img).toHaveClass('opacity-100');
    });

    it('handles error state', () => {
        render(<ProgressiveImage src={src} alt={alt} fallbackSrc="fallback.jpg" />);
        const img = screen.getByRole('img');

        fireEvent.error(img);

        expect(img).toHaveAttribute('src', 'fallback.jpg');
    });
});
