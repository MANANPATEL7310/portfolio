# Binary Search Templates (Complete Notes)

## Template 1: Exact Binary Search (Closed Interval)

### When to use

Use this template when you need to:

- Find whether an element exists.
    
- Return the index of any occurrence of the target.
    
- Search in arrays with unique elements.
    

### Search Space

```
[low, high]
```

Both `low` and `high` are **valid indices**.

### Initialization

```java
int low = 0;
int high = n - 1;
```

### Loop

```java
while (low <= high) {
    int mid = low + (high - low) / 2;

    if (arr[mid] == target)
        return mid;

    else if (arr[mid] < target)
        low = mid + 1;

    else
        high = mid - 1;
}
```

### If target is not found

Usually return:

```java
return -1;
```

or

```java
return low;
```

if the problem asks for the insertion position (like LeetCode 35).

### Why `mid + 1` and `mid - 1`?

Because `mid` has already been checked.

If

```
arr[mid] < target
```

then

```
arr[mid]
```

can never be the answer.

So discard it.

```
low = mid + 1
```

Similarly,

```
high = mid - 1
```

discards `mid`.

### Time Complexity

```
O(log n)
```

---

# Template 2: Lower Bound Binary Search (Half-Open Interval)

### When to use

Use this template when you need to:

- Search Insert Position
    
- Lower Bound
    
- Upper Bound (with small modification)
    
- First occurrence
    
- Last occurrence (modified version)
    
- First element satisfying a condition
    
- Boundary search problems
    

### Search Space

```
[low, high)
```

Meaning:

```
low  -> included
high -> excluded
```

`high` is **NOT** a valid index.

It represents the position **after the last element**.

### Initialization

```java
int low = 0;
int high = n;
```

### Loop

```java
while (low < high) {

    int mid = low + (high - low) / 2;

    if (arr[mid] < target)
        low = mid + 1;

    else
        high = mid;
}
```

### Return

```java
return low;
```

This returns the **first index where**

```
arr[index] >= target
```

If every element is smaller than the target,

```
return n
```

which means "insert at the end."

---

# Why do we use `high = mid`?

Ask yourself:

> **Can `mid` still be the answer?**

If YES

```
keep it
```

So

```java
high = mid;
```

If NO

```
discard it
```

So

```java
high = mid - 1;
```

---

# Why do we use `low = mid + 1`?

If

```
arr[mid] < target
```

then

```
mid
```

cannot be the answer.

Everything before it is also too small.

So discard it.

```java
low = mid + 1;
```

Never write

```java
low = mid;
```

Otherwise

```
low
```

may never move, causing an infinite loop.

---

# Why don't we explicitly check `arr[mid] == target`?

Because the goal is NOT

```
Find target
```

The goal is

```
Find the first element >= target
```

The condition

```java
if(arr[mid] < target)
```

already divides the search space into:

```
Left Side:
arr[mid] < target
```

and

```
Right Side:
arr[mid] >= target
```

The `else` automatically handles both:

```
arr[mid] == target
```

and

```
arr[mid] > target
```

---

# Why is `high = n` instead of `n - 1`?

Because the insertion position can be

```
0
1
2
...
n-1
n
```

Example

```
Array

1 3 5

Target = 10
```

Correct insertion position is

```
3
```

which equals

```
n
```

Therefore we initialize

```java
high = n;
```

---

# Why don't we access `arr[n]`?

Suppose

```
low = 4
high = 5
```

Then

```
mid = 4
```

not

```
5
```

When

```
low == high == 5
```

the loop stops immediately.

Therefore

```
arr[n]
```

is never accessed.

---

# How to decide whether to discard `mid`?

Always ask:

> **Can `mid` still be the answer?**

### If NO

Discard it.

```java
low = mid + 1;
```

or

```java
high = mid - 1;
```

### If YES

Keep it.

```java
high = mid;
```

(or in some advanced variants, `low = mid`.)

---

# Comparison

|Feature|Template 1 (Exact Search)|Template 2 (Lower Bound)|
|---|---|---|
|Search Space|`[low, high]`|`[low, high)`|
|Initial `high`|`n - 1`|`n`|
|Loop|`low <= high`|`low < high`|
|`high` is valid index?|Yes|No|
|Return|Index or `-1`|First index satisfying condition|
|Equality check|Yes|No|
|Update Left|`low = mid + 1`|`low = mid + 1`|
|Update Right|`high = mid - 1`|`high = mid`|

---

# Easy Memory Trick

### Exact Search

```
Goal:
Find the target.

Template:
high = n-1
while(low <= high)

Question:
Have I already checked mid?

YES

Discard mid.
```

---

### Lower Bound

```
Goal:
Find the first valid position.

Template:
high = n
while(low < high)

Question:
Can mid still be the answer?

YES

Keep mid.
```

---

# Final Rule (Most Important)

Whenever writing a binary search, ask only one question:

> **Can `mid` still be the answer?**

- **No** → Discard `mid` (`mid + 1` or `mid - 1`).
    
- **Yes** → Keep `mid` (`high = mid` or another boundary-preserving update).
    

This single rule explains almost every binary search variation you'll encounter.