# Arrays

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Create:** [Declaration and Initialization](#declaration-and-initialization) · [2D Array Initialization](#2d-array-initialization) · [Jagged 2D Array](#jagged-2d-array)
- **Traverse and Modify:** [Traversal](#traversal) · [Swap](#swap) · [Reverse In Place](#reverse-in-place) · [Rotate Right by k](#rotate-right-by-k) · [Prefix Sum](#prefix-sum) · [2D Prefix Sum](#2d-prefix-sum) · [Difference Array](#difference-array) · [Kadane (Maximum Subarray)](#kadane-maximum-subarray) · [Transpose Square Matrix](#transpose-square-matrix)
- **java.util.Arrays:** [Arrays.sort()](#arrayssort) · [Arrays.fill()](#arraysfill) · [Arrays.stream() max / min](#arraysstream-max--min) · [Stream sum and conversions](#stream-sum-and-conversions) · [Arrays.copyOf() and copyOfRange()](#arrayscopyof-and-copyofrange) · [Arrays.equals(), toString(), deepToString()](#arraysequals-tostring-deeptostring) · [Arrays.binarySearch()](#arraysbinarysearch)
- **Array and List Conversion:** [int[] to ArrayList](#int-to-arraylist) · [ArrayList to int[]](#arraylist-to-int) · [List<int[]> to int[][]](#listint-to-int) · [Arrays.asList()](#arraysaslist) · [Object Array to Resizable List](#object-array-to-resizable-list)
- **ArrayList:** [Core Operations](#core-operations) · [set, addAll, contains](#set-addall-contains)

## Create
### Declaration and Initialization

**USED IN MY SOLUTIONS** · #1, #208, #204

**Syntax:**

```java
int[] a = new int[n];                  // zeros
int[] b = {1, 2, 3};
boolean[] seen = new boolean[n];       // false
char[] cs = new char[26];
String[] words = new String[n];        // nulls
return new int[] {0, 1};
```

**Complexity:** O(n)

### 2D Array Initialization

**USED IN MY SOLUTIONS** · #51, #59, #994

**Syntax:**

```java
int[][] g = new int[rows][cols];
char[][] board = new char[n][n];
int[][] dirs = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
int m = g.length, c = g[0].length;
```

**Complexity:** O(rows × cols)

### Jagged 2D Array

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] tri = new int[n][];
for (int i = 0; i < n; i++) tri[i] = new int[i + 1];
```

## Traverse and Modify
### Traversal

**USED IN MY SOLUTIONS** · #1, #1351

**Syntax:**

```java
for (int i = 0; i < nums.length; i++) { }
for (int num : nums) { }
for (int i = 0; i < grid.length; i++)
    for (int j = 0; j < grid[i].length; j++) { }
```

**Complexity:** O(n), or O(rows × cols)

### Swap

**USED IN MY SOLUTIONS** · #31, #46, #75

**Syntax:**

```java
void swap(int[] arr, int i, int j) {
    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}
```

**Complexity:** O(1)

### Reverse In Place

**USED IN MY SOLUTIONS** · #31, #189, #344

**Syntax:**

```java
void reverse(int[] arr, int l, int r) {
    while (l < r) {
        int temp = arr[l];
        arr[l++] = arr[r];
        arr[r--] = temp;
    }
}
```

**Complexity:** O(n)

### Rotate Right by k

**USED IN MY SOLUTIONS** · #189

**Syntax:**

```java
void reverse(int[] a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
void rotate(int[] a, int k) {
    k %= a.length;
    reverse(a, 0, a.length - 1);
    reverse(a, 0, k - 1);
    reverse(a, k, a.length - 1);
}
```

**Complexity:** O(n) time, O(1) space

### Prefix Sum

**USED IN MY SOLUTIONS** · #303

**Syntax:**

```java
int[] prefix = new int[nums.length + 1];
for (int i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];
int rangeSum = prefix[right + 1] - prefix[left];   // inclusive [left, right]
```

**Note:** The extra leading 0 removes the `left == 0` special case.

**Complexity:** O(n) build, O(1) query

### 2D Prefix Sum

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] p = new int[rows + 1][cols + 1];
for (int i = 0; i < rows; i++)
    for (int j = 0; j < cols; j++)
        p[i + 1][j + 1] = grid[i][j] + p[i][j + 1] + p[i + 1][j] - p[i][j];
// sum of (r1,c1)..(r2,c2):
// p[r2+1][c2+1] - p[r1][c2+1] - p[r2+1][c1] + p[r1][c1]
```

**Complexity:** O(rows × cols) build, O(1) query

### Difference Array

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[] diff = new int[n + 1];
diff[left] += x;               // add x to [left, right]
diff[right + 1] -= x;
for (int i = 1; i < n; i++) diff[i] += diff[i - 1];
```

**Complexity:** O(1) per update, O(n) rebuild

### Kadane (Maximum Subarray)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int best = nums[0], cur = nums[0];
for (int i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
}
```

**Note:** #53 is in your solutions with a different all-negative pre-check; this form handles it in one pass.

**Complexity:** O(n)

### Transpose Square Matrix

**USED IN MY SOLUTIONS** · #48

**Syntax:**

```java
for (int i = 0; i < matrix.length; i++)
    for (int j = i + 1; j < matrix.length; j++) {
        int t = matrix[i][j];
        matrix[i][j] = matrix[j][i];
        matrix[j][i] = t;
    }
```

**Note:** Rotate 90° clockwise = reverse row order, then transpose.

**Complexity:** O(n²)

## java.util.Arrays
### Arrays.sort()

**USED IN MY SOLUTIONS** · #15, #3517

**Syntax:**

```java
Arrays.sort(nums);
Arrays.sort(chars, 0, chars.length / 2);    // range [from, to)
```

**Complexity:** O(n log n)

### Arrays.fill()

**USED IN MY SOLUTIONS** · #743, #787

**Syntax:**

```java
int[] dist = new int[n];
Arrays.fill(dist, Integer.MAX_VALUE);
for (int[] row : grid) Arrays.fill(row, -1);
```

**Complexity:** O(n)

### Arrays.stream() max / min

**USED IN MY SOLUTIONS** · #1283, #1482

**Syntax:**

```java
int max = Arrays.stream(nums).max().getAsInt();
int min = Arrays.stream(nums).min().getAsInt();
```

**Complexity:** O(n)

### Stream sum and conversions

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int sum = Arrays.stream(nums).sum();
int[] fromList = list.stream().mapToInt(Integer::intValue).toArray();
List<Integer> boxed = Arrays.stream(nums).boxed().collect(Collectors.toList());
```

**Note:** Needs `import java.util.stream.Collectors;`.

**Complexity:** O(n)

### Arrays.copyOf() and copyOfRange()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[] copy = Arrays.copyOf(nums, nums.length);
int[] bigger = Arrays.copyOf(nums, nums.length + 5);    // padded with 0
int[] part = Arrays.copyOfRange(nums, left, right);     // [left, right)
int[] clone = nums.clone();
System.arraycopy(nums, 0, copy, 0, nums.length);
```

**Note:** For 2D arrays `clone()` is shallow; clone each row.

**Complexity:** O(n)

### Arrays.equals(), toString(), deepToString()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean same = Arrays.equals(a, b);
boolean same2D = Arrays.deepEquals(grid, matrix);
System.out.println(Arrays.toString(nums));
System.out.println(Arrays.deepToString(grid));
```

**Complexity:** O(n)

### Arrays.binarySearch()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int idx = Arrays.binarySearch(nums, target);     // array must be sorted
int insertAt = idx >= 0 ? idx : -(idx + 1);
```

**Note:** With duplicates it may return any matching index.

**Complexity:** O(log n)

## Array and List Conversion
### int[] to ArrayList

**USED IN MY SOLUTIONS** · #46

**Syntax:**

```java
List<Integer> res = new ArrayList<>();
for (int num : nums) res.add(num);
```

**Complexity:** O(n)

### ArrayList to int[]

**USED IN MY SOLUTIONS** · #239, #932

**Syntax:**

```java
int[] out = new int[list.size()];
for (int i = 0; i < list.size(); i++) out[i] = list.get(i);
```

**Complexity:** O(n)

### List<int[]> to int[][]

**USED IN MY SOLUTIONS** · #56, #57

**Syntax:**

```java
List<int[]> res = new ArrayList<>();
return res.toArray(new int[0][]);
```

**Complexity:** O(n)

### Arrays.asList()

**USED IN MY SOLUTIONS** · #15, #18

**Syntax:**

```java
List<Integer> triple = Arrays.asList(1, 2, 3);
```

**Note:** Fixed size: `set` works, `add`/`remove` throw.

### Object Array to Resizable List

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
String[] words = {"a", "b"};
List<String> w = new ArrayList<>(Arrays.asList(words));
String[] back = w.toArray(new String[0]);
```

**Complexity:** O(n)

## ArrayList
### Core Operations

**USED IN MY SOLUTIONS** · #54, #78, #56

**Syntax:**

```java
List<Integer> res = new ArrayList<>();
res.add(5);
int first = res.get(0);
int size = res.size();
res.remove(res.size() - 1);        // remove last
boolean empty = res.isEmpty();
res.clear();
```

**Note:** `list.remove(int)` removes by index; use `remove(Integer.valueOf(v))` for a value.

**Complexity:** add/get O(1) amortized, remove at index O(n)

### set, addAll, contains

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
List<Integer> res = new ArrayList<>(Arrays.asList(1, 2));
res.set(0, 9);
res.add(0, 7);                     // insert at index, O(n)
res.addAll(Arrays.asList(3, 4));
boolean has = res.contains(3);     // O(n)
int at = res.indexOf(3);
```
