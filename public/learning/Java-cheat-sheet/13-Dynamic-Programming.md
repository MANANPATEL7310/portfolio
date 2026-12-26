# Dynamic Programming

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Templates:** [Memoization (Top-Down, 1D)](#memoization-top-down-1d) · [Memoization (Top-Down, 2D)](#memoization-top-down-2d) · [Memoization with HashMap Key](#memoization-with-hashmap-key) · [Tabulation (Bottom-Up)](#tabulation-bottom-up) · [Initialization Patterns](#initialization-patterns) · [2D Initialization of First Row and Column](#2d-initialization-of-first-row-and-column)
- **1D DP:** [Fibonacci / Climbing Stairs (O(1) Space)](#fibonacci--climbing-stairs-o1-space) · [House Robber](#house-robber) · [Best Time to Buy and Sell](#best-time-to-buy-and-sell) · [Longest Increasing Subsequence](#longest-increasing-subsequence)
- **Knapsack:** [0/1 and Unbounded Knapsack](#01-and-unbounded-knapsack) · [Coin Change (Minimum Coins)](#coin-change-minimum-coins) · [Subset Sum](#subset-sum)
- **2D DP:** [Grid Paths](#grid-paths) · [Longest Common Subsequence](#longest-common-subsequence) · [Edit Distance](#edit-distance)
- **Space Optimization and Tree DP:** [Rolling 1D Row](#rolling-1d-row) · [Trapping Rain Water (Prefix / Suffix Max)](#trapping-rain-water-prefix--suffix-max) · [Tree DP (Return State from Children)](#tree-dp-return-state-from-children)

## Templates
### Memoization (Top-Down, 1D)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int solve(int n, int[] memo) {          // memo filled with -1
    if (n <= 1) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = solve(n - 1, memo) + solve(n - 2, memo);
}
```

**Complexity:** O(n)

### Memoization (Top-Down, 2D)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
long paths(int r, int c, Long[][] memo) {
    if (r == 0 || c == 0) return 1;
    if (memo[r][c] != null) return memo[r][c];
    return memo[r][c] = paths(r - 1, c, memo) + paths(r, c - 1, memo);
}
// paths(m - 1, n - 1, new Long[m][n])
```

**Complexity:** O(m × n)

### Memoization with HashMap Key

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Map<String, Integer> memo = new HashMap<>();
int ways(int i, int sum, int[] a, int target) {
    if (i == a.length) return sum == target ? 1 : 0;
    String key = i + "," + sum;
    Integer hit = memo.get(key);
    if (hit != null) return hit;
    int res = ways(i + 1, sum + a[i], a, target) + ways(i + 1, sum - a[i], a, target);
    memo.put(key, res);
    return res;
}
```

**Note:** Speeds up the plain recursion used in #494.

**Complexity:** O(n × distinct sums)

### Tabulation (Bottom-Up)

**USED IN MY SOLUTIONS** · #338

**Syntax:**

```java
int[] dp = new int[n + 1];
int sub = 1;
for (int i = 1; i <= n; i++) {          // count bits (#338)
    if (sub * 2 == i) sub = i;
    dp[i] = dp[i - sub] + 1;
}
```

**Complexity:** O(n)

### Initialization Patterns

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[] dp = new int[n + 1];
Arrays.fill(dp, Integer.MAX_VALUE);       // minimize
dp[0] = 0;
int[] best = new int[n + 1];
Arrays.fill(best, Integer.MIN_VALUE);     // maximize
boolean[] can = new boolean[target + 1];
can[0] = true;
int[][] memo = new int[n][target + 1];
for (int[] row : memo) Arrays.fill(row, -1);
```

**Note:** Check for the sentinel before adding to it.

### 2D Initialization of First Row and Column

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] dp = new int[rows][cols];
for (int i = 0; i < rows; i++) dp[i][0] = 1;
for (int j = 0; j < cols; j++) dp[0][j] = 1;
```

## 1D DP
### Fibonacci / Climbing Stairs (O(1) Space)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int prev = 1, cur = 1;
for (int i = 2; i <= n; i++) {
    int next = prev + cur;
    prev = cur;
    cur = next;
}
```

**Complexity:** O(n) time, O(1) space

### House Robber

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int skip = 0, take = 0;
for (int v : nums) {
    int t = skip + v;
    skip = Math.max(skip, take);
    take = t;
}
int res = Math.max(skip, take);
```

**Complexity:** O(n)

### Best Time to Buy and Sell

**USED IN MY SOLUTIONS** · #121

**Syntax:**

```java
int minBuy = Integer.MAX_VALUE, profit = 0;
for (int p : nums) {
    minBuy = Math.min(minBuy, p);
    profit = Math.max(profit, p - minBuy);
}
```

**Complexity:** O(n)

### Longest Increasing Subsequence

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[] tails = new int[nums.length];
int len = 0;
for (int v : nums) {
    int i = Arrays.binarySearch(tails, 0, len, v);
    if (i < 0) i = -(i + 1);
    tails[i] = v;
    if (i == len) len++;
}
```

**Note:** Strictly increasing.

**Complexity:** O(n log n)

## Knapsack
### 0/1 and Unbounded Knapsack

**USED IN MY SOLUTIONS** · #3946

**Syntax:**

```java
// 0/1: each item once -> iterate capacity downward
for (int b = budget; b >= cost; b--) dp[b] = Math.max(dp[b], dp[b - cost] + value);
// unbounded: reuse item -> iterate capacity upward
for (int b = cost; b <= budget; b++) dp[b] = Math.max(dp[b], dp[b - cost] + value);
```

**Complexity:** O(budget) per item

### Coin Change (Minimum Coins)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[] dp = new int[target + 1];
Arrays.fill(dp, target + 1);
dp[0] = 0;
for (int coin : nums)
    for (int a = coin; a <= target; a++)
        dp[a] = Math.min(dp[a], dp[a - coin] + 1);
int res = dp[target] > target ? -1 : dp[target];
```

**Complexity:** O(target × coins)

### Subset Sum

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean[] dp = new boolean[target + 1];
dp[0] = true;
for (int v : nums)
    for (int t = target; t >= v; t--) dp[t] |= dp[t - v];
```

**Complexity:** O(n × target)

## 2D DP
### Grid Paths

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] dp = new int[rows][cols];
for (int i = 0; i < rows; i++)
    for (int j = 0; j < cols; j++)
        dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];
```

**Complexity:** O(rows × cols)

### Longest Common Subsequence

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] dp = new int[s.length() + 1][t.length() + 1];
for (int i = 1; i <= s.length(); i++)
    for (int j = 1; j <= t.length(); j++)
        dp[i][j] = s.charAt(i - 1) == t.charAt(j - 1)
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
```

**Complexity:** O(n × m)

### Edit Distance

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] dp = new int[s.length() + 1][t.length() + 1];
for (int i = 0; i <= s.length(); i++) dp[i][0] = i;
for (int j = 0; j <= t.length(); j++) dp[0][j] = j;
for (int i = 1; i <= s.length(); i++)
    for (int j = 1; j <= t.length(); j++)
        dp[i][j] = s.charAt(i - 1) == t.charAt(j - 1) ? dp[i - 1][j - 1]
                : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
```

**Complexity:** O(n × m)

## Space Optimization and Tree DP
### Rolling 1D Row

**USED IN MY SOLUTIONS** · #3665

**Syntax:**

```java
int[] dp = new int[cols];
dp[0] = 1;
for (int i = 0; i < rows; i++) {
    for (int j = 1; j < cols; j++) dp[j] += dp[j - 1];     // above + left
}
return dp[cols - 1];
```

**Note:** Unique-paths form; #3665 applies the same rolling row to a grid with mirrors.

**Complexity:** O(rows × cols) time, O(cols) space

### Trapping Rain Water (Prefix / Suffix Max)

**USED IN MY SOLUTIONS** · #42

**Syntax:**

```java
int n = nums.length;
int[] leftMax = new int[n], rightMax = new int[n];
leftMax[0] = nums[0];
rightMax[n - 1] = nums[n - 1];
for (int i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], nums[i]);
for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.max(rightMax[i + 1], nums[i]);
int water = 0;
for (int i = 0; i < n; i++) water += Math.min(leftMax[i], rightMax[i]) - nums[i];
```

**Complexity:** O(n)

### Tree DP (Return State from Children)

**USED IN MY SOLUTIONS** · #1373, #865

**Syntax:**

```java
int[] rob(TreeNode node) {               // {skipNode, takeNode}
    if (node == null) return new int[2];
    int[] l = rob(node.left), r = rob(node.right);
    return new int[] {Math.max(l[0], l[1]) + Math.max(r[0], r[1]), node.val + l[0] + r[0]};
}
```

**Note:** Same "return state upward" pattern as your `Info` classes; the robbery recurrence is an addition.

**Complexity:** O(n)
