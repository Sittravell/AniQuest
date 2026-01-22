import { render, screen, fireEvent, act } from '@testing-library/react';
import { SearchBar } from './SearchBar';
import { SearchContainer } from './SearchContainer';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';

// Mock the store
jest.mock('@/features/search/hooks/useSearchStore');

describe('SearchBar', () => {
    it('renders with placeholder', () => {
        render(<SearchBar value="" onChange={jest.fn()} />);
        expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    });

    it('calls onChange when typing', () => {
        const handleChange = jest.fn();
        render(<SearchBar value="" onChange={handleChange} />);

        const input = screen.getByPlaceholderText(/search/i);
        fireEvent.change(input, { target: { value: 'Naruto' } });

        expect(handleChange).toHaveBeenCalledWith('Naruto');
    });
});

describe('SearchContainer Integration', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('updates store after debounce', async () => {
        const mockSetQuery = jest.fn();
        (useSearchStore as unknown as jest.Mock).mockReturnValue({
            query: '',
            setQuery: mockSetQuery,
        });

        jest.useFakeTimers();

        render(<SearchContainer />);

        // Clearing initial call from mount
        mockSetQuery.mockClear();

        const input = screen.getByPlaceholderText(/search/i);

        // Type "One Piece"
        fireEvent.change(input, { target: { value: 'One Piece' } });

        // Should NOT be called immediately (debounce pending)
        expect(mockSetQuery).not.toHaveBeenCalled();

        // Fast-forward time
        act(() => {
            jest.advanceTimersByTime(500);
        });

        // NOW it should be called
        expect(mockSetQuery).toHaveBeenCalledWith('One Piece');

        jest.useRealTimers();
    });
});
