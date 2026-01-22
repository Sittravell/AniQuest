import React from 'react';
import { FavoritesView } from '@/features/favorites/components/FavoritesView';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'My Favorites | AniQuest',
    description: 'Your personal collection of favorite anime.',
};

export default function FavoritesPage() {
    return <FavoritesView />;
}
