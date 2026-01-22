'use client';

import React, { useEffect, useState } from 'react';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { useDebounce } from '@/hooks/useDebounce';
import { SearchBar } from './SearchBar';

export const SearchContainer: React.FC = () => {
    const { setQuery, query } = useSearchStore();
    // Initialize local state with global query to stay in sync if needed (though usually query starts empty)
    const [inputValue, setInputValue] = useState(query);

    // Debounce the local input value
    const debouncedValue = useDebounce(inputValue, 500);

    // Sync debounced value with store
    useEffect(() => {
        // Only update store if the value is different to avoid loops (though Zustand selector check handles this too)
        // We also want to allow clearing the search.
        setQuery(debouncedValue);
    }, [debouncedValue, setQuery]);

    return (
        <SearchBar
            value={inputValue}
            onChange={setInputValue}
            placeholder="Search for an anime (e.g., Naruto)"
        />
    );
};
