import React from 'react';
import { AnimeDetailContainer } from '@/features/anime/components/AnimeDetailContainer';
import { Metadata } from 'next';

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    return {
        title: `Anime Details - ${id} | AnimeQuest`,
    };
}

export default async function AnimeDetailPage({ params }: PageProps) {
    const { id } = await params;
    const numericId = parseInt(id, 10);

    return <AnimeDetailContainer id={numericId} />;
}
