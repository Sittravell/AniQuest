'use client';

import React, { useEffect, useState } from 'react';
import { useSearchStore } from '@/features/search/hooks/useSearchStore';
import { useDebounce } from '@/hooks/useDebounce';
import { SearchBar } from './SearchBar';

export const SearchContainer: React.FC = () => {
    const { setQuery, query } = useSearchStore();

    const [inputValue, setInputValue] = useState(query);


    const debouncedValue = useDebounce(inputValue, 500);

    useEffect(() => {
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
