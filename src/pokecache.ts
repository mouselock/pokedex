type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(cacheInterval: number) {
        this.#interval = cacheInterval;
        this.#startReapLoop();
    };

    #reap() {
        for (const [key, entry] of this.#cache) {
            if ((Date.now() - entry.createdAt) > this.#interval) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(()=>(this.#reap(), this.#interval));
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    add<T>(key: string, cachedData: T) {
        this.#cache.set(key, { createdAt: Date.now(), val: cachedData });
    }

    get<T>(key: string): T | undefined {
        if (this.#cache.has(key)) {
            return this.#cache.get(key)!.val as T;
        }
        return undefined;
    }
}

