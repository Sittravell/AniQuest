import React from 'react';
import { Card } from '@/components/ui/card';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onChange,
    placeholder = 'Search...',
}) => {
    return (
        <Card className="w-full max-w-2xl mx-auto mb-8 overflow-hidden">
            <div className="relative flex items-center px-4 py-3">
                {/* Search Icon SVG */}
                <svg
                    className="w-5 h-5 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                >
                    <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                </svg>
                <input
                    type="search"
                    className="w-full p-2 pl-4 text-sm text-gray-900 bg-transparent border-none outline-none dark:text-white placeholder-gray-500 focus:ring-0"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    aria-label="Search anime"
                />
            </div>
        </Card>
    );
};
