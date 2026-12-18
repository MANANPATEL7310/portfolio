# Recognizing State Transitions in Dynamic Programming

Dynamic programming becomes intuitive once you treat every DP state as the **exact minimum information** needed to make the next decision.

## Step-by-Step Framework

1. **Define the subproblem in plain words:** What does `dp[i]` or `dp[i][j]` represent?
2. **Identify base cases:** Smallest valid indices or empty prefixes.
3. **Write the transition:** Express the current state strictly from already-solved smaller states.
4. **Optimize space:** Check if row `i` depends only on row `i - 1`.

```mermaid
flowchart LR
    R["1. Recursive Brute Force"] --> M["2. Top-Down Memoization"]
    M --> T["3. Bottom-Up Tabulation"]
    T --> S["4. Rolling Space Optimization"]
```

## Example: House Robber Transition

```ts
export function rob(nums: number[]): number {
  let prevTwo = 0
  let prevOne = 0

  for (const amount of nums) {
    const current = Math.max(prevOne, prevTwo + amount)
    prevTwo = prevOne
    prevOne = current
  }

  return prevOne
}
```

| Stage | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| Brute Force Recursion | $O(2^n)$ | $O(n)$ | Recomputes overlapping subproblems |
| Memoization | $O(n)$ | $O(n)$ | Caches each index once |
| **Rolling Variables** | **$O(n)$** | **$O(1)$** | Only `prevOne` & `prevTwo` needed |
