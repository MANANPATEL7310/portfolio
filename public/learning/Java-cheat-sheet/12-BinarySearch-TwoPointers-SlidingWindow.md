# Binary Search, Two Pointers and Sliding Window

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Binary Search:** [Standard Binary Search](#standard-binary-search) · [Lower Bound (first index >= target)](#lower-bound-first-index--target) · [Upper Bound (first index > target)](#upper-bound-first-index--target) · [First and Last Occurrence](#first-and-last-occurrence) · [Rotated Array Search](#rotated-array-search) · [Minimum in Rotated Array](#minimum-in-rotated-array) · [Peak Element](#peak-element) · [Binary Search on Answer](#binary-search-on-answer) · [Integer Square Root](#integer-square-root) · [Staircase Search (Sorted Matrix)](#staircase-search-sorted-matrix)
- **Two Pointers:** [Opposite Ends](#opposite-ends) · [3Sum](#3sum) · [Slow and Fast Pointer (In-Place Write)](#slow-and-fast-pointer-in-place-write) · [Cycle in a Sequence (Floyd)](#cycle-in-a-sequence-floyd) · [Merge from the Back](#merge-from-the-back) · [In-Array Marking (Values 1..n)](#in-array-marking-values-1n)
- **Sliding Window:** [Fixed-Size Window](#fixed-size-window) · [Variable-Size Window (Longest Valid)](#variable-size-window-longest-valid) · [Longest Substring Without Repeats](#longest-substring-without-repeats) · [Count Subarrays Containing All](#count-subarrays-containing-all) · [Smallest Valid Window](#smallest-valid-window)
- **Greedy (Frequent in Your Solutions):** [Jump Game](#jump-game)

## Binary Search
### Standard Binary Search

**USED IN MY SOLUTIONS** · #704

**Syntax:**

```java
int low = 0, high = nums.length - 1;
while (low <= high) {
    int mid = low + (high - low) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
}
return -1;                 // return low for the insert position (#35)
```

**Complexity:** O(log n)

### Lower Bound (first index >= target)

**USED IN MY SOLUTIONS** · #57

**Syntax:**

```java
int lowerBound(int[] a, int target) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;             // may equal a.length
}
```

**Complexity:** O(log n)

### Upper Bound (first index > target)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int upperBound(int[] a, int target) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= target) lo = mid + 1;
        else hi = mid;
    }
    return lo;             // count of x = upperBound(a, x) - lowerBound(a, x)
}
```

**Complexity:** O(log n)

### First and Last Occurrence

**USED IN MY SOLUTIONS** · #34

**Syntax:**

```java
int boundary(int[] a, int target, boolean first) {
    int lo = 0, hi = a.length - 1, idx = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > target) hi = mid - 1;
        else if (a[mid] < target) lo = mid + 1;
        else {
            idx = mid;
            if (first) hi = mid - 1;
            else lo = mid + 1;
        }
    }
    return idx;
}
```

**Complexity:** O(log n)

### Rotated Array Search

**USED IN MY SOLUTIONS** · #33

**Syntax:**

```java
int searchRotated(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) {                                  // left half sorted
            if (target >= a[lo] && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                                                // right half sorted
            if (target > a[mid] && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}
```

**Note:** With duplicates (#81): if `a[lo] == a[mid] && a[mid] == a[hi]`, do `lo++; hi--`.

**Complexity:** O(log n)

### Minimum in Rotated Array

**USED IN MY SOLUTIONS** · #153, #33

**Syntax:**

```java
int lo = 0, hi = nums.length - 1;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
}
return nums[lo];
```

**Complexity:** O(log n), distinct values

### Peak Element

**USED IN MY SOLUTIONS** · #852, #162

**Syntax:**

```java
int lo = 0, hi = nums.length - 1;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1;
    else hi = mid;
}
return lo;
```

**Complexity:** O(log n)

### Binary Search on Answer

**USED IN MY SOLUTIONS** · #875, #1011, #1283, #1482

**Syntax:**

```java
boolean feasible(int[] a, int cap, int limit) {       // example: #875
    long hours = 0;
    for (int v : a) hours += (v + cap - 1L) / cap;
    return hours <= limit;
}
int minAnswer(int[] a, int limit) {
    int lo = 1, hi = Arrays.stream(a).max().getAsInt(), ans = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (feasible(a, mid, limit)) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}
```

**Note:** For "maximize", set `ans = mid; lo = mid + 1` when feasible.

**Complexity:** O(n log R)

### Integer Square Root

**USED IN MY SOLUTIONS** · #69

**Syntax:**

```java
int lo = 1, hi = x / 2;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    long sq = (long) mid * mid;
    if (sq == x) return mid;
    if (sq < x) lo = mid + 1;
    else hi = mid - 1;
}
return x < 2 ? x : hi;
```

**Complexity:** O(log x)

### Staircase Search (Sorted Matrix)

**USED IN MY SOLUTIONS** · #74, #240

**Syntax:**

```java
int row = 0, col = matrix[0].length - 1;
while (row < matrix.length && col >= 0) {
    if (matrix[row][col] == target) return true;
    if (matrix[row][col] > target) col--;
    else row++;
}
return false;
```

**Complexity:** O(rows + cols)

## Two Pointers
### Opposite Ends

**USED IN MY SOLUTIONS** · #167, #11

**Syntax:**

```java
int l = 0, r = nums.length - 1;
while (l < r) {
    int sum = nums[l] + nums[r];
    if (sum == target) return new int[] {l, r};
    if (sum < target) l++;
    else r--;
}
return new int[] {-1, -1};
```

**Note:** Requires sorted input for pair sum.

**Complexity:** O(n)

### 3Sum

**USED IN MY SOLUTIONS** · #15

**Syntax:**

```java
Arrays.sort(nums);
List<List<Integer>> res = new ArrayList<>();
for (int i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    int l = i + 1, r = nums.length - 1;
    while (l < r) {
        int sum = nums[i] + nums[l] + nums[r];
        if (sum < 0) l++;
        else if (sum > 0) r--;
        else {
            res.add(Arrays.asList(nums[i], nums[l++], nums[r--]));
            while (l < r && nums[l] == nums[l - 1]) l++;
            while (l < r && nums[r] == nums[r + 1]) r--;
        }
    }
}
```

**Complexity:** O(n²)

### Slow and Fast Pointer (In-Place Write)

**USED IN MY SOLUTIONS** · #26, #27

**Syntax:**

```java
int write = 0;
for (int read = 0; read < nums.length; read++)
    if (nums[read] != target) nums[write++] = nums[read];
return write;
```

**Note:** Remove duplicates from sorted array: keep when `write == 0 || nums[read] != nums[write - 1]`.

**Complexity:** O(n)

### Cycle in a Sequence (Floyd)

**USED IN MY SOLUTIONS** · #287, #202

**Syntax:**

```java
int slow = nums[0], fast = nums[0];
do {
    slow = nums[slow];
    fast = nums[nums[fast]];
} while (slow != fast);
slow = nums[0];
while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }
return slow;                       // duplicate number (#287)
```

**Complexity:** O(n) time, O(1) space

### Merge from the Back

**USED IN MY SOLUTIONS** · #88

**Syntax:**

```java
int i = m - 1, j = n - 1, k = m + n - 1;
while (j >= 0)
    a[k--] = (i >= 0 && a[i] > b[j]) ? a[i--] : b[j--];
```

**Complexity:** O(m + n)

### In-Array Marking (Values 1..n)

**USED IN MY SOLUTIONS** · #442

**Syntax:**

```java
for (int i = 0; i < nums.length; i++) {
    int v = Math.abs(nums[i]);
    if (nums[v - 1] < 0) list.add(v);      // seen before
    nums[v - 1] *= -1;
}
```

**Note:** Each value appears at most twice.

**Complexity:** O(n) time, O(1) extra

## Sliding Window
### Fixed-Size Window

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int sum = 0, best = Integer.MIN_VALUE;
for (int r = 0; r < nums.length; r++) {
    sum += nums[r];
    if (r >= k) sum -= nums[r - k];
    if (r >= k - 1) best = Math.max(best, sum);
}
```

**Note:** Your fixed-window solution is the deque version (#239): [Stack, Queue and Deque](06-Stack-Queue-Deque.md#sliding-window-maximum-monotonic-deque).

**Complexity:** O(n)

### Variable-Size Window (Longest Valid)

**USED IN MY SOLUTIONS** · #2958, #3090, #2024

**Syntax:**

```java
Map<Integer, Integer> window = new HashMap<>();
int l = 0, best = 0;
for (int r = 0; r < nums.length; r++) {
    window.merge(nums[r], 1, Integer::sum);
    while (window.get(nums[r]) > k) window.merge(nums[l++], -1, Integer::sum);
    best = Math.max(best, r - l + 1);
}
```

**Note:** Window logic is from #2958; `merge` is an added shorthand.

**Complexity:** O(n)

### Longest Substring Without Repeats

**USED IN MY SOLUTIONS** · #3

**Syntax:**

```java
Map<Character, Integer> last = new HashMap<>();
int l = 0, best = 0;
for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r);
    if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);
    last.put(c, r);
    best = Math.max(best, r - l + 1);
}
```

**Complexity:** O(n)

### Count Subarrays Containing All

**USED IN MY SOLUTIONS** · #1358

**Syntax:**

```java
int[] freq = new int[3];
int l = 0, total = 0;
for (int r = 0; r < s.length(); r++) {
    freq[s.charAt(r) - 'a']++;
    while (freq[0] > 0 && freq[1] > 0 && freq[2] > 0) {
        total += s.length() - r;
        freq[s.charAt(l++) - 'a']--;
    }
}
```

**Complexity:** O(n)

### Smallest Valid Window

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int l = 0, sum = 0, best = Integer.MAX_VALUE;
for (int r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
        best = Math.min(best, r - l + 1);
        sum -= nums[l++];
    }
}
int answer = best == Integer.MAX_VALUE ? 0 : best;
```

**Note:** Positive numbers only.

**Complexity:** O(n)

## Greedy (Frequent in Your Solutions)
### Jump Game

**USED IN MY SOLUTIONS** · #55, #45

**Syntax:**

```java
int jumps = 0, end = 0, farthest = 0;
for (int i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i == end) { jumps++; end = farthest; }
}
```

**Complexity:** O(n)
