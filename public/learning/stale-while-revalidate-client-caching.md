# Stale-While-Revalidate Caching for Client APIs

Public community APIs (such as GitHub contribution proxies or LeetCode stats wrappers) can occasionally take **5–20 seconds** on cold-starts or hit temporary rate limits. Blocking your portfolio UI behind a loading spinner degrades the first impression.

## How Mode A (24h Cache + Background Refresh) Works

Instead of fetching from scratch on every visit, we combine **three layers**:

1. **React State (in-memory)** — drives instant UI rendering across route transitions.
2. **`localStorage` Cache** — persists the latest successful API response with a `fetchedAt` timestamp.
3. **Centralized Fallback (`src/data/`)** — provides baseline data on a visitor's very first visit.

```mermaid
flowchart TD
    A["Page Mounts"] --> B{"localStorage cache exists?"}
    B -- "Yes" --> C["Render cached API data immediately"]
    B -- "No" --> D["Render centralized src/data fallback"]
    C --> E{"Age < 24 hours?"}
    E -- "Yes" --> F["Skip network call"]
    E -- "No" --> G["Background fetch public API"]
    D --> G
    G -- "Success" --> H["Update state + localStorage + UI"]
    G -- "Timeout / Error" --> I["Keep existing data intact"]
```

## Cache Contract Example

```ts
export interface CachedPayload<T> {
  data: T
  fetchedAt: number
  sourceKey: string
}

export function isCacheValid(entry: CachedPayload<unknown> | null, ttlMs: number): boolean {
  if (!entry) return false
  return Date.now() - entry.fetchedAt < ttlMs
}
```

> Storing `sourceKey` (like your GitHub or LeetCode username) ensures that switching accounts in `.env` never serves stale data from a previous username.

## Comparison

| Strategy | First Paint | Offline / Timeout Resilience | Network Usage |
|---|---|---|---|
| Fetch on mount only | Slow (spinner) | Empty / error state | High |
| Static JSON only | Instant | Always works | None (manual updates) |
| **Mode A (24h SWR)** | **Instant** | **Keeps latest cached snapshot** | **Minimal (1/day per visitor)** |
