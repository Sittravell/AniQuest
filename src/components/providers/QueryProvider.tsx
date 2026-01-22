'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

export default function QueryProvider({ children }: { children: ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        // Global default staleTime
                        // - Data is considered fresh for 1 minute
                        staleTime: 60 * 1000,
                        // Garbage collection time
                        gcTime: 5 * 60 * 1000,
                        // Retry failed requests once before showing error
                        retry: 1,
                        // Refetch on window focus is generally good for UX, keep default (true)
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
}
