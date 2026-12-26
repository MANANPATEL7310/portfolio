# HashMap and HashSet

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **HashMap:** [Initialization](#initialization) · [put() and get()](#put-and-get) · [containsKey()](#containskey) · [getOrDefault()](#getordefault) · [putIfAbsent()](#putifabsent) · [remove()](#remove) · [computeIfAbsent() and merge()](#computeifabsent-and-merge) · [containsValue() and replace()](#containsvalue-and-replace)
- **Iteration:** [keySet()](#keyset) · [entrySet()](#entryset) · [values() and forEach()](#values-and-foreach)
- **HashSet:** [Initialization, add(), contains(), size()](#initialization-add-contains-size) · [Set of Lists (Deduplicate Results)](#set-of-lists-deduplicate-results) · [add() Return Value and Set from Collection](#add-return-value-and-set-from-collection)
- **Templates:** [Frequency Counter](#frequency-counter) · [Duplicate Detection](#duplicate-detection) · [Two Sum](#two-sum) · [Prefix Sum Count (Subarray Sum = k)](#prefix-sum-count-subarray-sum--k) · [Set Intersection](#set-intersection) · [Intersection, Union, Difference with Sets](#intersection-union-difference-with-sets)
- **Ordered Maps and Sets:** [TreeMap](#treemap) · [TreeSet, LinkedHashMap, LinkedHashSet](#treeset-linkedhashmap-linkedhashset)
- **Design:** [HashMap from Scratch (Chaining)](#hashmap-from-scratch-chaining)

## HashMap
### Initialization

**USED IN MY SOLUTIONS** · #1, #138, #1386

**Syntax:**

```java
Map<Integer, Integer> m = new HashMap<>();
Map<Character, Integer> cm = new HashMap<>();
Map<Integer, Set<Integer>> groups = new HashMap<>();
```

### put() and get()

**USED IN MY SOLUTIONS** · #1, #13

**Syntax:**

```java
map.put(1, 10);
map.put('I' - 'A', 1);
Integer val = map.get(1);    // null if absent
```

**Complexity:** O(1) average

### containsKey()

**USED IN MY SOLUTIONS** · #1, #560

**Syntax:**

```java
if (map.containsKey(target - x)) { int i = map.get(target - x); }
```

**Complexity:** O(1) average

### getOrDefault()

**USED IN MY SOLUTIONS** · #560, #1679

**Syntax:**

```java
map.put(x, map.getOrDefault(x, 0) + 1);
```

**Complexity:** O(1) average

### putIfAbsent()

**USED IN MY SOLUTIONS** · #1386

**Syntax:**

```java
Map<Integer, Set<Integer>> rowsMap = new HashMap<>();
rowsMap.putIfAbsent(r, new HashSet<>());
rowsMap.get(r).add(c);
```

**Complexity:** O(1) average

### remove()

**USED IN MY SOLUTIONS** · #349

**Syntax:**

```java
map.remove(x);
```

**Complexity:** O(1) average

### computeIfAbsent() and merge()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Map<String, List<String>> groups = new HashMap<>();
groups.computeIfAbsent("key", key -> new ArrayList<>()).add("value");
map.merge(x, 1, Integer::sum);                                  // increment
map.merge(x, -1, (old, d) -> old + d == 0 ? null : old + d);    // decrement, drop at 0
map.computeIfPresent(x, (key, val) -> val + 1);
```

**Complexity:** O(1) average

### containsValue() and replace()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean has = map.containsValue(5);       // O(n)
map.replace(x, 100);                      // only if key exists
```

## Iteration
### keySet()

**USED IN MY SOLUTIONS** · #347, #1386

**Syntax:**

```java
for (int key : map.keySet()) { int val = map.get(key); }
```

**Complexity:** O(n)

### entrySet()

**USED IN MY SOLUTIONS** · #692, #2150

**Syntax:**

```java
for (Map.Entry<Integer, Integer> e : map.entrySet()) {
    int key = e.getKey(), val = e.getValue();
}
```

**Complexity:** O(n)

### values() and forEach()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
for (int val : map.values()) { }
map.forEach((key, val) -> System.out.println(key + " " + val));
```

**Note:** Do not add or remove keys while iterating; use `map.entrySet().removeIf(...)`.

## HashSet
### Initialization, add(), contains(), size()

**USED IN MY SOLUTIONS** · #217, #2336

**Syntax:**

```java
Set<Integer> seen = new HashSet<>();
seen.add(x);
boolean has = seen.contains(x);
seen.remove(x);
int size = seen.size();
```

**Complexity:** O(1) average

### Set of Lists (Deduplicate Results)

**USED IN MY SOLUTIONS** · #39, #90

**Syntax:**

```java
Set<List<Integer>> unique = new HashSet<>();
unique.add(new ArrayList<>(list));
List<List<Integer>> res = new ArrayList<>(unique);
```

**Note:** `int[]` as a key compares by reference; use `List<Integer>` or a `String`.

### add() Return Value and Set from Collection

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean isNew = set.add(x);              // false if already present
Set<Integer> copy = new HashSet<>(list);
```

## Templates
### Frequency Counter

**USED IN MY SOLUTIONS** · #347, #3020

**Syntax:**

```java
Map<Integer, Integer> freq = new HashMap<>();
for (int num : nums) freq.put(num, freq.getOrDefault(num, 0) + 1);
```

**Complexity:** O(n)

### Duplicate Detection

**USED IN MY SOLUTIONS** · #217

**Syntax:**

```java
Set<Integer> seen = new HashSet<>();
for (int num : nums) {
    if (seen.contains(num)) return true;
    seen.add(num);
}
return false;
```

**Complexity:** O(n)

### Two Sum

**USED IN MY SOLUTIONS** · #1

**Syntax:**

```java
Map<Integer, Integer> indexOf = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    Integer j = indexOf.get(target - nums[i]);
    if (j != null) return new int[] {j, i};
    indexOf.put(nums[i], i);
}
```

**Complexity:** O(n)

### Prefix Sum Count (Subarray Sum = k)

**USED IN MY SOLUTIONS** · #560

**Syntax:**

```java
Map<Integer, Integer> seenSums = new HashMap<>();
seenSums.put(0, 1);
int sum = 0, count = 0;
for (int num : nums) {
    sum += num;
    count += seenSums.getOrDefault(sum - k, 0);
    seenSums.put(sum, seenSums.getOrDefault(sum, 0) + 1);
}
```

**Complexity:** O(n)

### Set Intersection

**USED IN MY SOLUTIONS** · #349

**Syntax:**

```java
Map<Integer, Integer> in = new HashMap<>();
for (int v : b) in.put(v, in.getOrDefault(v, 0) + 1);
List<Integer> common = new ArrayList<>();
for (int v : a) if (in.remove(v) != null) common.add(v);
```

**Complexity:** O(n + m)

### Intersection, Union, Difference with Sets

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Set<Integer> s1 = new HashSet<>(Arrays.asList(1, 2, 3));
Set<Integer> s2 = new HashSet<>(Arrays.asList(2, 3, 4));

Set<Integer> inter = new HashSet<>(s1);
inter.retainAll(s2);                      // {2, 3}
Set<Integer> union = new HashSet<>(s1);
union.addAll(s2);                         // {1, 2, 3, 4}
Set<Integer> diff = new HashSet<>(s1);
diff.removeAll(s2);                       // {1}
```

**Complexity:** O(n + m) average

## Ordered Maps and Sets
### TreeMap

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
TreeMap<Integer, Integer> tm = new TreeMap<>();
tm.put(5, 1);
Integer lowKey = tm.firstKey(), highKey = tm.lastKey();
Integer floor = tm.floorKey(x);       // <= x, or null
Integer ceil = tm.ceilingKey(x);      // >= x, or null
Integer lower = tm.lowerKey(x);       // <  x
Integer higher = tm.higherKey(x);     // >  x
Map.Entry<Integer, Integer> first = tm.pollFirstEntry();
```

**Complexity:** O(log n)

### TreeSet, LinkedHashMap, LinkedHashSet

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
TreeSet<Integer> ts = new TreeSet<>();
ts.add(3);
int smallest = ts.first(), largest = ts.last();
Integer atLeast = ts.ceiling(x), atMost = ts.floor(x);
Map<Integer, Integer> inOrder = new LinkedHashMap<>();   // insertion order
Set<Integer> orderedSet = new LinkedHashSet<>();
```

**Complexity:** TreeSet O(log n); linked variants O(1) average

## Design
### HashMap from Scratch (Chaining)

**USED IN MY SOLUTIONS** · #706

**Syntax:**

```java
class MyHashMap {
    class Node {
        int key, value;
        Node next;
        Node(int key, int value, Node next) { this.key = key; this.value = value; this.next = next; }
    }
    private final Node[] buckets = new Node[1000];

    public void put(int key, int value) {
        int i = key % buckets.length;
        for (Node c = buckets[i]; c != null; c = c.next)
            if (c.key == key) { c.value = value; return; }
        buckets[i] = new Node(key, value, buckets[i]);
    }

    public int get(int key) {
        for (Node c = buckets[key % buckets.length]; c != null; c = c.next)
            if (c.key == key) return c.value;
        return -1;
    }

    public void remove(int key) {
        int i = key % buckets.length;
        Node prev = null;
        for (Node c = buckets[i]; c != null; prev = c, c = c.next)
            if (c.key == key) {
                if (prev == null) buckets[i] = c.next; else prev.next = c.next;
                return;
            }
    }
}
```

**Note:** Assumes non-negative keys.

**Complexity:** O(1) average
