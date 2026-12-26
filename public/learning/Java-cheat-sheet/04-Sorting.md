# Sorting

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Built-in Sorting:** [Sort int[] Ascending](#sort-int-ascending) · [Sort int[] Descending](#sort-int-descending) · [Sort Integer[] Descending](#sort-integer-descending) · [int[] vs Integer[]](#int-vs-integer) · [Collections.sort()](#collectionssort) · [List.sort()](#listsort) · [List Ascending / Descending](#list-ascending--descending)
- **Custom Order:** [Lambda Sorting](#lambda-sorting) · [Multiple-Condition Sorting](#multiple-condition-sorting) · [Comparator.comparingInt()](#comparatorcomparingint) · [Comparator.comparing() and thenComparing()](#comparatorcomparing-and-thencomparing) · [2D Array Column Sort](#2d-array-column-sort) · [Sort Each Row](#sort-each-row) · [Sort Map Entries by Value](#sort-map-entries-by-value) · [Comparable Implementation](#comparable-implementation)
- **Manual Sorting Templates:** [Merge Sort (Array)](#merge-sort-array) · [Dutch National Flag (0, 1, 2)](#dutch-national-flag-0-1-2) · [Counting Sort (Non-negative Values)](#counting-sort-non-negative-values) · [Quick Sort](#quick-sort) · [Insertion Sort](#insertion-sort)
- **Intervals:** [Merge Overlapping Intervals](#merge-overlapping-intervals)

## Built-in Sorting
### Sort int[] Ascending

**USED IN MY SOLUTIONS** · #15, #217

**Syntax:**

```java
Arrays.sort(nums);
```

**Complexity:** O(n log n)

### Sort int[] Descending

**USED IN MY SOLUTIONS** · #3016

**Syntax:**

```java
Arrays.sort(nums);
for (int l = 0, r = nums.length - 1; l < r; l++, r--) {
    int t = nums[l]; nums[l] = nums[r]; nums[r] = t;
}
```

**Note:** `Collections.reverseOrder()` does not work on `int[]`.

**Complexity:** O(n log n)

### Sort Integer[] Descending

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Integer[] boxed = {5, 2, 8, 1};
Arrays.sort(boxed, Collections.reverseOrder());
```

**Alternative:**

```java
Integer[] boxed = {5, 2, 8, 1};
Arrays.sort(boxed);
Collections.reverse(Arrays.asList(boxed));
```

**Note:** Both need an object array, not `int[]`.

**Complexity:** O(n log n)

### int[] vs Integer[]

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Integer[] boxed = Arrays.stream(nums).boxed().toArray(Integer[]::new);
Arrays.sort(boxed, (p, q) -> Integer.compare(Math.abs(p), Math.abs(q)));
```

**Note:** Custom comparators need objects; `int[]` sorting accepts none.

**Complexity:** O(n log n)

### Collections.sort()

**USED IN MY SOLUTIONS** · #451

**Syntax:**

```java
Collections.sort(list, (p, q) -> Integer.compare(q, p));   // descending
```

**Complexity:** O(n log n)

### List.sort()

**USED IN MY SOLUTIONS** · #3947

**Syntax:**

```java
List<int[]> cand = new ArrayList<>();
cand.sort((p, q) -> Integer.compare(p[0], q[0]));
```

**Complexity:** O(n log n)

### List Ascending / Descending

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Collections.sort(list);
list.sort(null);                              // natural order
list.sort(Collections.reverseOrder());
list.sort(Comparator.reverseOrder());
Collections.reverse(list);                    // reverses, does not sort
```

**Complexity:** O(n log n); `reverse` is O(n)

## Custom Order
### Lambda Sorting

**USED IN MY SOLUTIONS** · #56, #452, #1710

**Syntax:**

```java
Arrays.sort(intervals, (p, q) -> Integer.compare(p[0], q[0]));   // by start
Arrays.sort(intervals, (p, q) -> Integer.compare(p[1], q[1]));   // by end
Arrays.sort(intervals, (p, q) -> Integer.compare(q[1], p[1]));   // by end, desc
```

**Note:** Prefer `Integer.compare` over `p - q`, which can overflow.

**Complexity:** O(n log n)

### Multiple-Condition Sorting

**USED IN MY SOLUTIONS** · #1288, #435

**Syntax:**

```java
// start ascending, then end descending
Arrays.sort(intervals, (p, q) -> p[0] == q[0]
        ? Integer.compare(q[1], p[1])
        : Integer.compare(p[0], q[0]));
```

**Complexity:** O(n log n)

### Comparator.comparingInt()

**USED IN MY SOLUTIONS** · #3169

**Syntax:**

```java
Arrays.sort(intervals, Comparator.comparingInt(p -> p[0]));
```

**Complexity:** O(n log n)

### Comparator.comparing() and thenComparing()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
String[] words = {"bb", "a"};
Arrays.sort(words, Comparator.comparing(String::length)
        .thenComparing(Comparator.naturalOrder()));
Arrays.sort(intervals, Comparator.<int[]>comparingInt(p -> p[0])
        .thenComparingInt(p -> p[1]));
Arrays.sort(words, Comparator.comparing(String::length).reversed());
```

**Note:** The explicit `<int[]>` is needed when chaining off a lambda.

**Complexity:** O(n log n)

### 2D Array Column Sort

**USED IN MY SOLUTIONS** · #3169

**Syntax:**

```java
Arrays.sort(grid, (p, q) -> Integer.compare(p[0], q[0]));
```

**Complexity:** O(rows log rows)

### Sort Each Row

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
for (int[] row : grid) Arrays.sort(row);
```

### Sort Map Entries by Value

**USED IN MY SOLUTIONS** · #451

**Syntax:**

```java
Map<Character, Integer> freq = new HashMap<>();
List<Map.Entry<Character, Integer>> entries = new ArrayList<>(freq.entrySet());
entries.sort((p, q) -> q.getValue() - p.getValue());    // counts only, no overflow
```

**Complexity:** O(n log n)

### Comparable Implementation

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
class Task implements Comparable<Task> {
    int priority;
    String name;

    @Override
    public int compareTo(Task o) {
        if (priority != o.priority) return Integer.compare(priority, o.priority);
        return name.compareTo(o.name);
    }
}
```

**Note:** Your `compareTo` version (#347) is in [Java Fundamentals](01-Java-Fundamentals.md#comparable-template).

## Manual Sorting Templates
### Merge Sort (Array)

**USED IN MY SOLUTIONS** · #912

**Syntax:**

```java
void mergeSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);
    mergeSort(a, mid + 1, hi);
    int[] tmp = new int[hi - lo + 1];
    int i = lo, j = mid + 1, k = 0;
    while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    System.arraycopy(tmp, 0, a, lo, tmp.length);
}
```

**Note:** Call `mergeSort(a, 0, a.length - 1)`. Linked list version: [Linked Lists](08-LinkedLists.md#merge-sort-a-linked-list).

**Complexity:** O(n log n) time, O(n) space

### Dutch National Flag (0, 1, 2)

**USED IN MY SOLUTIONS** · #75

**Syntax:**

```java
int lo = 0, i = 0, hi = nums.length - 1;
while (i <= hi) {
    if (nums[i] == 0) {
        int t = nums[lo]; nums[lo++] = nums[i]; nums[i++] = t;
    } else if (nums[i] == 2) {
        int t = nums[hi]; nums[hi--] = nums[i]; nums[i] = t;
    } else {
        i++;
    }
}
```

**Complexity:** O(n) time, O(1) space

### Counting Sort (Non-negative Values)

**USED IN MY SOLUTIONS** · #1833

**Syntax:**

```java
int max = 0;
for (int v : nums) max = Math.max(max, v);
int[] count = new int[max + 1];
for (int v : nums) count[v]++;
int idx = 0;
for (int v = 0; v <= max; v++)
    while (count[v]-- > 0) nums[idx++] = v;
```

**Complexity:** O(n + max)

### Quick Sort

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int p = a[lo + (int) (Math.random() * (hi - lo + 1))];
    int lt = lo, i = lo, gt = hi;
    while (i <= gt) {
        if (a[i] < p) { int t = a[lt]; a[lt++] = a[i]; a[i++] = t; }
        else if (a[i] > p) { int t = a[gt]; a[gt--] = a[i]; a[i] = t; }
        else i++;
    }
    quickSort(a, lo, lt - 1);
    quickSort(a, gt + 1, hi);
}
```

**Complexity:** O(n log n) average, O(n²) worst

### Insertion Sort

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
for (int i = 1; i < nums.length; i++) {
    int key = nums[i], j = i - 1;
    while (j >= 0 && nums[j] > key) { nums[j + 1] = nums[j]; j--; }
    nums[j + 1] = key;
}
```

**Complexity:** O(n²), O(n) if nearly sorted

## Intervals
### Merge Overlapping Intervals

**USED IN MY SOLUTIONS** · #56

**Syntax:**

```java
Arrays.sort(intervals, (p, q) -> Integer.compare(p[0], q[0]));
List<int[]> res = new ArrayList<>();
for (int[] cur : intervals) {
    if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) {
        res.add(new int[] {cur[0], cur[1]});
    } else {
        int[] last = res.get(res.size() - 1);
        last[1] = Math.max(last[1], cur[1]);
    }
}
```

**Complexity:** O(n log n)
