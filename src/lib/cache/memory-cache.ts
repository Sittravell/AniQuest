type CacheEntry<T> = {
    value: T;
    expiry: number;
};

export class MemoryCache {
    private cache: Map<string, CacheEntry<any>> = new Map();

    constructor(private defaultTtlSeconds: number = 60) { }

    set<T>(key: string, value: T, ttlSeconds?: number): void {
        const ttl = ttlSeconds ?? this.defaultTtlSeconds;
        const expiry = Date.now() + ttl * 1000;
        this.cache.set(key, { value, expiry });
    }

    get<T>(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry) return null;

        if (Date.now() > entry.expiry) {
            this.cache.delete(key);
            return null;
        }

        return entry.value as T;
    }

    clear(): void {
        this.cache.clear();
    }
}
