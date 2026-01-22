import { FetchApiClient } from '@/lib/api/client';
import { JikanService } from './jikan.service';

// Centralized service configuration
const isServer = typeof window === 'undefined';
const baseUrl = isServer ? 'https://api.jikan.moe/v4' : '/api/jikan';

const client = new FetchApiClient(baseUrl);
export const animeService = new JikanService(client);
