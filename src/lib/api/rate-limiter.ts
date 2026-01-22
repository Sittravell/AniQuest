export class RateLimiter {
    private queue: Array<() => void> = [];
    private processing = false;
    private lastRequestTime = 0;
    private minInterval: number;

    constructor(maxRequests: number, perMilliseconds: number) {
        // Calculate minimum gap between requests to uniformly distribute them
        this.minInterval = perMilliseconds / maxRequests;
    }

    async add<T>(fn: () => Promise<T>): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            const execute = async () => {
                try {
                    const result = await fn();
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            };

            this.queue.push(execute);
            this.processQueue();
        });
    }

    private async processQueue() {
        if (this.processing || this.queue.length === 0) {
            return;
        }

        this.processing = true;

        while (this.queue.length > 0) {
            const now = Date.now();
            const timeSinceLast = now - this.lastRequestTime;
            const waitTime = Math.max(0, this.minInterval - timeSinceLast);

            if (waitTime > 0) {
                await new Promise(resolve => setTimeout(resolve, waitTime));
            }

            const task = this.queue.shift();
            if (task) {
                this.lastRequestTime = Date.now();
                // We don't await the task itself to block the timer logic, 
                // but we might want sequential execution? 
                // The requirement is rate limiting strictly. 
                // Using 'await task()' blocks the queue until completion, which is safer for strict serial execution.
                // However, rate limiting usually applies to *dispatching*.
                // Jikan: "3 requests per second". 
                // Dispatching them spaced out is correct. We don't need to wait for response to start next timer.
                // BUT, to keep `processQueue` simple and linear:
                task();
            }
        }

        this.processing = false;
    }
}
