# Recursion and Backtracking

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Templates:** [Recursive Function and Base Case](#recursive-function-and-base-case) · [Backtracking Template](#backtracking-template) · [State Restoration](#state-restoration)
- **Subsets:** [Subsets (Pick / Skip)](#subsets-pick--skip) · [Subsets via Bitmask](#subsets-via-bitmask)
- **Permutations:** [Permutations (Swap)](#permutations-swap) · [Permutations with Duplicates](#permutations-with-duplicates) · [Next Permutation](#next-permutation)
- **Combinations:** [Combinations C(n, k)](#combinations-cn-k) · [Combination Sum (Reuse Allowed)](#combination-sum-reuse-allowed) · [Combination Sum II (Use Once, No Duplicates)](#combination-sum-ii-use-once-no-duplicates)
- **Classic Problems:** [Generate Parentheses](#generate-parentheses) · [Palindrome Partitioning](#palindrome-partitioning) · [N-Queens](#n-queens) · [Sudoku Solver](#sudoku-solver) · [Grid Word Search](#grid-word-search)

## Templates
### Recursive Function and Base Case

**USED IN MY SOLUTIONS** · #509, #50

**Syntax:**

```java
int fib(int n) {
    if (n <= 1) return n;               // base case
    return fib(n - 1) + fib(n - 2);     // recursive case
}
```

**Complexity:** O(2^n) without memoization

### Backtracking Template

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
void backtrack(int start, List<Integer> cur, List<List<Integer>> res, int[] nums) {
    res.add(new ArrayList<>(cur));                     // or only when goal reached
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;   // sorted input
        cur.add(nums[i]);                              // choose
        backtrack(i + 1, cur, res, nums);              // explore
        cur.remove(cur.size() - 1);                    // un-choose
    }
}
```

**Note:** This exact form solves Subsets II after sorting.

### State Restoration

**USED IN MY SOLUTIONS** · #46, #51, #78

**Syntax:**

```java
list.add(x);  /* recurse */  list.remove(list.size() - 1);   // list
board[r][c] = 'Q';  /* recurse */  board[r][c] = '.';        // grid
sb.append('(');  /* recurse */  sb.setLength(sb.length() - 1);  // builder
```

**Note:** The `StringBuilder` line is an addition; the list and grid forms are from your code.

## Subsets
### Subsets (Pick / Skip)

**USED IN MY SOLUTIONS** · #78

**Syntax:**

```java
void subsets(int[] nums, int i, List<Integer> cur, List<List<Integer>> res) {
    if (i == nums.length) { res.add(new ArrayList<>(cur)); return; }
    cur.add(nums[i]);
    subsets(nums, i + 1, cur, res);
    cur.remove(cur.size() - 1);
    subsets(nums, i + 1, cur, res);
}
```

**Complexity:** O(n × 2^n)

### Subsets via Bitmask

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
List<List<Integer>> res = new ArrayList<>();
for (int mask = 0; mask < (1 << nums.length); mask++) {
    List<Integer> cur = new ArrayList<>();
    for (int i = 0; i < nums.length; i++)
        if ((mask & (1 << i)) != 0) cur.add(nums[i]);
    res.add(cur);
}
```

**Complexity:** O(n × 2^n)

## Permutations
### Permutations (Swap)

**USED IN MY SOLUTIONS** · #46

**Syntax:**

```java
void permute(int[] a, int idx, List<List<Integer>> res) {
    if (idx == a.length) {
        List<Integer> p = new ArrayList<>();
        for (int v : a) p.add(v);
        res.add(p);
        return;
    }
    for (int i = idx; i < a.length; i++) {
        int t = a[idx]; a[idx] = a[i]; a[i] = t;
        permute(a, idx + 1, res);
        t = a[idx]; a[idx] = a[i]; a[i] = t;
    }
}
```

**Complexity:** O(n × n!)

### Permutations with Duplicates

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
void permuteUnique(int[] a, boolean[] used, List<Integer> cur, List<List<Integer>> res) {
    if (cur.size() == a.length) { res.add(new ArrayList<>(cur)); return; }
    for (int i = 0; i < a.length; i++) {
        if (used[i] || (i > 0 && a[i] == a[i - 1] && !used[i - 1])) continue;
        used[i] = true;
        cur.add(a[i]);
        permuteUnique(a, used, cur, res);
        cur.remove(cur.size() - 1);
        used[i] = false;
    }
}
```

**Note:** Sort `a` first.

**Complexity:** O(n × n!)

### Next Permutation

**USED IN MY SOLUTIONS** · #31

**Syntax:**

```java
void nextPermutation(int[] a) {
    int i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i >= 0) {
        int j = a.length - 1;
        while (a[j] <= a[i]) j--;
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    for (int l = i + 1, r = a.length - 1; l < r; l++, r--) {
        int t = a[l]; a[l] = a[r]; a[r] = t;
    }
}
```

**Complexity:** O(n)

## Combinations
### Combinations C(n, k)

**USED IN MY SOLUTIONS** · #77

**Syntax:**

```java
void combine(int start, int n, int k, List<Integer> cur, List<List<Integer>> res) {
    if (cur.size() == k) { res.add(new ArrayList<>(cur)); return; }
    for (int num = start; num <= n; num++) {
        cur.add(num);
        combine(num + 1, n, k, cur, res);
        cur.remove(cur.size() - 1);
    }
}
```

**Complexity:** O(k × C(n, k))

### Combination Sum (Reuse Allowed)

**USED IN MY SOLUTIONS** · #39

**Syntax:**

```java
void comboSum(int[] c, int remain, int start, List<Integer> cur, List<List<Integer>> res) {
    if (remain == 0) { res.add(new ArrayList<>(cur)); return; }
    for (int i = start; i < c.length; i++) {
        if (c[i] > remain) continue;
        cur.add(c[i]);
        comboSum(c, remain - c[i], i, cur, res);      // i: reuse
        cur.remove(cur.size() - 1);
    }
}
```

**Complexity:** exponential

### Combination Sum II (Use Once, No Duplicates)

**USED IN MY SOLUTIONS** · #40

**Syntax:**

```java
void comboSum2(int[] c, int remain, int start, List<Integer> cur, List<List<Integer>> res) {
    if (remain == 0) { res.add(new ArrayList<>(cur)); return; }
    for (int i = start; i < c.length; i++) {
        if (i > start && c[i] == c[i - 1]) continue;
        if (c[i] > remain) break;
        cur.add(c[i]);
        comboSum2(c, remain - c[i], i + 1, cur, res);
        cur.remove(cur.size() - 1);
    }
}
```

**Note:** Sort `c` first.

**Complexity:** O(n × 2^n)

## Classic Problems
### Generate Parentheses

**USED IN MY SOLUTIONS** · #22

**Syntax:**

```java
void gen(String cur, int open, int close, int n, List<String> res) {
    if (cur.length() == 2 * n) { res.add(cur); return; }
    if (open < n) gen(cur + "(", open + 1, close, n, res);
    if (close < open) gen(cur + ")", open, close + 1, n, res);
}
```

**Complexity:** O(4^n / √n)

### Palindrome Partitioning

**USED IN MY SOLUTIONS** · #131

**Syntax:**

```java
void partition(String s, int start, List<String> cur, List<List<String>> res) {
    if (start == s.length()) { res.add(new ArrayList<>(cur)); return; }
    for (int end = start + 1; end <= s.length(); end++) {
        String part = s.substring(start, end);
        if (!new StringBuilder(part).reverse().toString().equals(part)) continue;
        cur.add(part);
        partition(s, end, cur, res);
        cur.remove(cur.size() - 1);
    }
}
```

**Note:** Index-based version of your #131.

**Complexity:** O(n × 2^n)

### N-Queens

**USED IN MY SOLUTIONS** · #51, #52

**Syntax:**

```java
void solve(char[][] b, int row, List<List<String>> res) {
    if (row == b.length) {
        List<String> snap = new ArrayList<>();
        for (char[] r : b) snap.add(new String(r));
        res.add(snap);
        return;
    }
    for (int col = 0; col < b.length; col++) {
        if (!safe(b, row, col)) continue;
        b[row][col] = 'Q';
        solve(b, row + 1, res);
        b[row][col] = '.';
    }
}
boolean safe(char[][] b, int row, int col) {
    for (int i = 1; i <= row; i++) {
        if (b[row - i][col] == 'Q') return false;
        if (col - i >= 0 && b[row - i][col - i] == 'Q') return false;
        if (col + i < b.length && b[row - i][col + i] == 'Q') return false;
    }
    return true;
}
```

**Complexity:** O(n!)

### Sudoku Solver

**USED IN MY SOLUTIONS** · #37

**Syntax:**

```java
boolean solve(char[][] b, int cell) {
    if (cell == 81) return true;
    int r = cell / 9, c = cell % 9;
    if (b[r][c] != '.') return solve(b, cell + 1);
    for (char d = '1'; d <= '9'; d++) {
        if (!safe(b, r, c, d)) continue;
        b[r][c] = d;
        if (solve(b, cell + 1)) return true;
        b[r][c] = '.';
    }
    return false;
}
boolean safe(char[][] b, int r, int c, char d) {
    for (int i = 0; i < 9; i++)
        if (b[r][i] == d || b[i][c] == d || b[r / 3 * 3 + i / 3][c / 3 * 3 + i % 3] == d)
            return false;
    return true;
}
```

**Complexity:** exponential

### Grid Word Search

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean search(char[][] b, int r, int c, String w, int i) {
    if (i == w.length()) return true;
    if (r < 0 || r >= b.length || c < 0 || c >= b[0].length || b[r][c] != w.charAt(i)) return false;
    char keep = b[r][c];
    b[r][c] = '#';
    boolean ok = search(b, r + 1, c, w, i + 1) || search(b, r - 1, c, w, i + 1)
              || search(b, r, c + 1, w, i + 1) || search(b, r, c - 1, w, i + 1);
    b[r][c] = keep;
    return ok;
}
```

**Complexity:** O(rows × cols × 4^L)
