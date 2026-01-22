import { RateLimiter } from './rate-limiter';

describe('RateLimiter', () => {
    jest.useFakeTimers();

    it('should execute immediate request immediately', async () => {
        const limiter = new RateLimiter(3, 1000); // 3 reqs per 1000ms
        const task = jest.fn().mockResolvedValue('success');

        await limiter.add(task);
        expect(task).toHaveBeenCalled();
    });

    it('should verify spacing between requests', async () => {
        // Enforce 1 request every 333ms (approx)
        const limiter = new RateLimiter(3, 1000);
        const task1 = jest.fn().mockResolvedValue(1);
        const task2 = jest.fn().mockResolvedValue(2);

        const p1 = limiter.add(task1);
        const p2 = limiter.add(task2);

        // First task should run immediately
        expect(task1).toHaveBeenCalled();
        expect(task2).not.toHaveBeenCalled();

        // Advance time by 300ms (not enough)
        await jest.advanceTimersByTimeAsync(300);
        expect(task2).not.toHaveBeenCalled();

        // Advance time to 340ms (enough for second slot)
        await jest.advanceTimersByTimeAsync(40);
        expect(task2).toHaveBeenCalled();

        await Promise.all([p1, p2]);
    });

    it('should queue multiple requests execution order', async () => {
        const limiter = new RateLimiter(1, 1000); // 1 req per sec

        const results: number[] = [];
        const t1 = limiter.add(async () => { results.push(1); return 1; });
        const t2 = limiter.add(async () => { results.push(2); return 2; });
        const t3 = limiter.add(async () => { results.push(3); return 3; });

        expect(results).toEqual([1]); // First runs immediately

        await jest.advanceTimersByTimeAsync(1000);
        expect(results).toEqual([1, 2]);

        await jest.advanceTimersByTimeAsync(1000);
        expect(results).toEqual([1, 2, 3]);

        await Promise.all([t1, t2, t3]);
    });
});
