# PriorityQueue and Heap

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Initialization:** [Min Heap](#min-heap) · [Max Heap](#max-heap) · [Custom Comparator](#custom-comparator) · [Heap from a Collection](#heap-from-a-collection)
- **Operations:** [add(), offer(), poll(), remove(), peek()](#add-offer-poll-remove-peek) · [Size and Empty Checks](#size-and-empty-checks) · [remove(Object) and clear()](#removeobject-and-clear)
- **Pairs and Objects:** [Pair-Based Priority Queue](#pair-based-priority-queue) · [Object with Multiple Conditions](#object-with-multiple-conditions) · [Comparable Objects in a Heap](#comparable-objects-in-a-heap) · [Double Comparator](#double-comparator)
- **Templates:** [K Largest (Size-k Min Heap)](#k-largest-size-k-min-heap) · [Top K Frequent](#top-k-frequent) · [Median from Data Stream (Two Heaps)](#median-from-data-stream-two-heaps)

## Initialization
### Min Heap

**USED IN MY SOLUTIONS** · #215, #703

**Syntax:**

```java
PriorityQueue<Integer> minHeap = new PriorityQueue<>();
```

### Max Heap

**USED IN MY SOLUTIONS** · #215, #295, #1046

**Syntax:**

```java
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());
```

**Alternative:**

```java
PriorityQueue<Integer> maxHeap = new PriorityQueue<>((p, q) -> Integer.compare(q, p));
```

**Note:** `Collections.reverseOrder()` also works.

### Custom Comparator

**USED IN MY SOLUTIONS** · #506, #743, #787

**Syntax:**

```java
PriorityQueue<int[]> byFirst = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));
PriorityQueue<int[]> byFirstDesc = new PriorityQueue<>((p, q) -> Integer.compare(q[0], p[0]));
```

### Heap from a Collection

**USED IN MY SOLUTIONS** · #451

**Syntax:**

```java
Map<Character, Integer> freq = new HashMap<>();
PriorityQueue<Character> heap = new PriorityQueue<>((p, q) -> freq.get(q) - freq.get(p));
heap.addAll(freq.keySet());
```

**Complexity:** O(n log n) with `addAll`

## Operations
### add(), offer(), poll(), remove(), peek()

**USED IN MY SOLUTIONS** · #215, #295

**Syntax:**

```java
pq.add(5);
pq.offer(3);
int top = pq.peek();       // null if empty
int out = pq.poll();       // removes top
pq.remove();               // removes top, throws if empty
```

**Complexity:** add/offer/poll O(log n), peek O(1)

### Size and Empty Checks

**USED IN MY SOLUTIONS** · #295, #703

**Syntax:**

```java
int size = pq.size();
boolean empty = pq.isEmpty();
```

**Complexity:** O(1)

### remove(Object) and clear()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
pq.remove(Integer.valueOf(5));     // one matching element
boolean has = pq.contains(3);
pq.clear();
```

**Complexity:** remove/contains O(n)

## Pairs and Objects
### Pair-Based Priority Queue

**USED IN MY SOLUTIONS** · #347, #692

**Syntax:**

```java
class Pair {
    int key, freq;
    Pair(int key, int freq) { this.key = key; this.freq = freq; }
}
PriorityQueue<Pair> heap = new PriorityQueue<>((p, q) -> p.freq - q.freq);
```

### Object with Multiple Conditions

**USED IN MY SOLUTIONS** · #692

**Syntax:**

```java
class Pair {
    String key; int freq;
    Pair(String key, int freq) { this.key = key; this.freq = freq; }
}
// lowest frequency first; ties: reverse alphabetical
PriorityQueue<Pair> heap = new PriorityQueue<>((p, q) ->
        p.freq != q.freq ? Integer.compare(p.freq, q.freq) : q.key.compareTo(p.key));
```

### Comparable Objects in a Heap

**USED IN MY SOLUTIONS** · #347

**Syntax:**

```java
class Item implements Comparable<Item> {
    int val;
    public int compareTo(Item o) { return Integer.compare(val, o.val); }
}
PriorityQueue<Item> maxItems = new PriorityQueue<>(Comparator.reverseOrder());
```

### Double Comparator

**USED IN MY SOLUTIONS** · #973

**Syntax:**

```java
PriorityQueue<double[]> far = new PriorityQueue<>((p, q) -> Double.compare(q[0], p[0]));
```

## Templates
### K Largest (Size-k Min Heap)

**USED IN MY SOLUTIONS** · #215, #703

**Syntax:**

```java
PriorityQueue<Integer> heap = new PriorityQueue<>();
for (int num : nums) {
    heap.offer(num);
    if (heap.size() > k) heap.poll();
}
return heap.peek();       // k-th largest
```

**Note:** For k smallest, use a max heap.

**Complexity:** O(n log k)

### Top K Frequent

**USED IN MY SOLUTIONS** · #347

**Syntax:**

```java
Map<Integer, Integer> freq = new HashMap<>();
for (int num : nums) freq.put(num, freq.getOrDefault(num, 0) + 1);

PriorityQueue<Integer> heap =
        new PriorityQueue<>((p, q) -> Integer.compare(freq.get(p), freq.get(q)));
for (int key : freq.keySet()) {
    heap.offer(key);
    if (heap.size() > k) heap.poll();
}
int[] res = new int[k];
for (int i = k - 1; i >= 0; i--) res[i] = heap.poll();
```

**Complexity:** O(n log k)

### Median from Data Stream (Two Heaps)

**USED IN MY SOLUTIONS** · #295

**Syntax:**

```java
class MedianFinder {
    private PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder());
    private PriorityQueue<Integer> high = new PriorityQueue<>();

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());
        if (high.size() > low.size()) low.offer(high.poll());
    }
    public double findMedian() {
        return low.size() > high.size() ? low.peek() : ((double) low.peek() + high.peek()) / 2;
    }
}
```

**Complexity:** add O(log n), median O(1)
