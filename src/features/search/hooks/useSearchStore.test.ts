import { renderHook, act } from '@testing-library/react';
import { useSearchStore } from './useSearchStore';

describe('useSearchStore', () => {
    beforeEach(() => {
        localStorage.clear();
        act(() => {
            useSearchStore.getState().reset();
        });
    });

    it('should return default initial state', () => {
        const { result } = renderHook(() => useSearchStore());
        expect(result.current.query).toBe('');
        expect(result.current.page).toBe(1);
        expect(result.current.viewMode).toBe('grid');
    });

    it('should update query and reset page to 1', () => {
        const { result } = renderHook(() => useSearchStore());

        act(() => {
            result.current.setPage(5); // Simulate user being on page 5
            result.current.setQuery('Naruto');
        });

        expect(result.current.query).toBe('Naruto');
        expect(result.current.page).toBe(1);
    });

    it('should update page', () => {
        const { result } = renderHook(() => useSearchStore());

        act(() => {
            result.current.setPage(2);
        });

        expect(result.current.page).toBe(2);
    });

    it('should update viewMode', () => {
        const { result } = renderHook(() => useSearchStore());

        act(() => {
            result.current.setViewMode('list');
        });

        expect(result.current.viewMode).toBe('list');
    });

    it('should persist viewMode to localStorage through middleware', () => {
        // Simulate existing storage
        // Note: Zustand persist is async by default in some versions, but synchronous for localStorage usually.
        // We test if initializing the store reads from localStorage.

        // 1. Set mode 'list'
        const { result } = renderHook(() => useSearchStore());
        act(() => {
            result.current.setViewMode('list');
        });

        // 2. Clear store from memory (mocking a reload technically requires unmounting or new store instantation)
        // Since zustand is a global singleton, we can't easily "destroy" it without hacks.
        // Instead, we check if the storage write happened.

        const stored = localStorage.getItem('search-storage');
        expect(stored).toBeTruthy();
        expect(stored).toContain('"viewMode":"list"');
    });
});
