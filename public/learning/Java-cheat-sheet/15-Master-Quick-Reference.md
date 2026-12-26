# Master Quick Reference

[← README](README.md)

`import java.util.*;` · Lines marked `// [+]` are **additional useful syntax**; unmarked syntax appears in your solutions.

**Jump to:** [Array](#array) · [String](#string) · [Sorting](#sorting) · [HashMap](#hashmap) · [HashSet](#hashset) · [Stack](#stack) · [Queue](#queue) · [PriorityQueue](#priorityqueue) · [LinkedList](#linkedlist) · [Tree](#tree) · [Graph](#graph) · [Binary Search](#binary-search) · [Two Pointers](#two-pointers) · [Sliding Window](#sliding-window) · [Recursion](#recursion) · [Backtracking](#backtracking) · [Dynamic Programming](#dynamic-programming) · [Math](#math-and-char) · [Complexity](#input-size-to-complexity) · [Comparisons](#comparison-tables)

## Array

```java
int[] arr = new int[n];
int[] init = {3, 1, 2};
int[][] g = new int[rows][cols];
int len = arr.length, width = g[0].length;
for (int v : init) { }
Arrays.sort(init);
Arrays.fill(arr, -1);
for (int[] row : g) Arrays.fill(row, -1);
int mx = Arrays.stream(init).max().getAsInt();
List<Integer> fixed = Arrays.asList(1, 2, 3);
List<int[]> pairs = new ArrayList<>();
int[][] matrixOut = pairs.toArray(new int[0][]);
int[] copy = Arrays.copyOf(init, init.length);              // [+]
int[] part = Arrays.copyOfRange(init, 0, 2);                // [+]
String shown = Arrays.toString(init);                       // [+]
String shown2D = Arrays.deepToString(g);                    // [+]
boolean same = Arrays.equals(init, copy);                   // [+]
int at = Arrays.binarySearch(init, 2);                      // [+]
int sum = Arrays.stream(init).sum();                        // [+]
```

[Full: Arrays](02-Arrays.md)

## String

```java
int len = s.length();
char c = s.charAt(0);
char[] cs = s.toCharArray();
String sub = s.substring(0, 1);                    // [begin, end)
int idx = s.indexOf("b", 0);
boolean has = s.contains("ab"), eq = s.equals(t);
int cmp = s.compareTo(t);
String[] words = s.trim().split("\\s+");
String repl = s.replace("a", "");
String num = String.valueOf(42), num2 = Integer.toString(42);
String made = new String(cs);
StringBuilder b = new StringBuilder();
b.append('a').append("bc");
b.deleteCharAt(b.length() - 1);
String rev = b.reverse().toString();
int[] freq = new int[26];
for (char ch : s.toCharArray()) freq[ch - 'a']++;
int last = s.lastIndexOf('a');                     // [+]
int parsed = Integer.parseInt("42");               // [+]
b.setCharAt(0, 'z');                               // [+]
b.insert(0, "x");                                  // [+]
b.delete(0, 1);                                    // [+]
String joined = String.join(",", words);           // [+]
```

[Full: Strings](03-Strings-StringBuilder.md)

## Sorting

```java
Arrays.sort(nums);                                                  // ascending
Arrays.sort(intervals, (p, q) -> Integer.compare(p[0], q[0]));      // by column
Arrays.sort(intervals, (p, q) -> p[0] == q[0]                       // two keys
        ? Integer.compare(q[1], p[1]) : Integer.compare(p[0], q[0]));
Arrays.sort(intervals, Comparator.comparingInt(p -> p[0]));
Collections.sort(list, (p, q) -> Integer.compare(q, p));            // descending
list.sort((p, q) -> Integer.compare(p, q));
Collections.reverse(list);
Integer[] boxed = {2, 1};
Arrays.sort(boxed, Collections.reverseOrder());                     // [+] Integer[] only
list.sort(Comparator.reverseOrder());                               // [+] on a List
Arrays.sort(intervals, Comparator.<int[]>comparingInt(p -> p[0])    // [+]
        .thenComparingInt(p -> p[1]));
String[] ws = {"bb", "a"};
Arrays.sort(ws, Comparator.comparing(String::length));              // [+]
```

[Full: Sorting](04-Sorting.md)

## HashMap

```java
Map<Integer, Integer> m = new HashMap<>();
m.put(1, 2);
m.put(x, m.getOrDefault(x, 0) + 1);
if (m.containsKey(x)) { int val = m.get(x); }
m.remove(x);
for (int key : m.keySet()) { }
for (Map.Entry<Integer, Integer> e : m.entrySet()) { int key = e.getKey(), val = e.getValue(); }
Map<Integer, Set<Integer>> groups = new HashMap<>();
groups.putIfAbsent(1, new HashSet<>());
groups.computeIfAbsent(2, key -> new HashSet<>()).add(5);   // [+]
m.merge(x, 1, Integer::sum);                                // [+]
for (int val : m.values()) { }                              // [+]
boolean hasVal = m.containsValue(2);                        // [+]
TreeMap<Integer, Integer> tm = new TreeMap<>();             // [+] sorted
Integer floor = tm.floorKey(x), ceil = tm.ceilingKey(x);    // [+]
```

[Full: HashMap and HashSet](05-HashMap-HashSet.md)

## HashSet

```java
Set<Integer> seen = new HashSet<>();
seen.add(x);
seen.contains(x);
seen.remove(x);
int count = seen.size();
boolean isNew = seen.add(x);          // [+] uses the return value
Set<Integer> other = new HashSet<>(list);   // [+]
seen.retainAll(other);                // [+] intersection
seen.addAll(other);                   // [+] union
seen.removeAll(other);                // [+] difference
```

## Stack

```java
Stack<Integer> st = new Stack<>();
st.push(1);
int top = st.peek();
int out = st.pop();
boolean empty = st.isEmpty();
Deque<Integer> fast = new ArrayDeque<>();    // [+] preferred stack
fast.push(1);                                // [+]
int popped = fast.pop();                     // [+]
// monotonic: next greater element index
int[] nge = new int[nums.length];
Arrays.fill(nge, -1);
for (int i = 0; i < nums.length; i++) {
    while (!st.isEmpty() && nums[st.peek()] < nums[i]) nge[st.pop()] = i;
    st.push(i);
}
```

[Full: Stack, Queue, Deque](06-Stack-Queue-Deque.md)

## Queue

```java
Queue<Integer> q = new LinkedList<>();      // or new ArrayDeque<>()
q.offer(1);
int front = q.peek();
int out = q.poll();
Deque<Integer> d = new LinkedList<>();
d.addLast(1);
d.addFirst(0);
int a1 = d.getFirst(), a2 = d.getLast();
d.removeFirst();
d.removeLast();
d.offerLast(3);                             // [+]
d.pollFirst();                              // [+]
```

## PriorityQueue

```java
PriorityQueue<Integer> min = new PriorityQueue<>();
PriorityQueue<Integer> max = new PriorityQueue<>(Comparator.reverseOrder());
PriorityQueue<int[]> byKey = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));
min.offer(3);
min.add(5);
int head = min.peek(), size = min.size();
int out = min.poll();
min.remove();
// k largest: offer, then if (min.size() > k) min.poll();
min.clear();                                // [+]
```

[Full: Heap](07-PriorityQueue-Heap.md)

## LinkedList

```java
ListNode dummy = new ListNode(0);
dummy.next = head;

ListNode prev = null, cur = head;           // reverse
while (cur != null) {
    ListNode nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
}                                           // prev = new head

ListNode slow = prev, fast = prev;          // middle / cycle
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) break;                // cycle
}
```

[Full: Linked Lists](08-LinkedLists.md)

## Tree

```java
int height(TreeNode n) {
    return n == null ? 0 : 1 + Math.max(height(n.left), height(n.right));
}
void inorder(TreeNode n, List<Integer> res) {      // preorder: add first; postorder: add last
    if (n == null) return;
    inorder(n.left, res);
    res.add(n.val);
    inorder(n.right, res);
}
void bfs(TreeNode root) {
    if (root == null) return;
    Queue<TreeNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty())
        for (int i = q.size(); i > 0; i--) {
            TreeNode n = q.poll();
            if (n.left != null) q.offer(n.left);
            if (n.right != null) q.offer(n.right);
        }
}
TreeNode search(TreeNode n, int v) {               // BST
    while (n != null && n.val != v) n = v < n.val ? n.left : n.right;
    return n;
}
TreeNode lca(TreeNode r, TreeNode p, TreeNode q) {
    if (r == null || r == p || r == q) return r;
    TreeNode a = lca(r.left, p, q), b = lca(r.right, p, q);
    return a != null && b != null ? r : a != null ? a : b;
}
```

[Full: Trees and BST](09-Trees-BST.md)

## Graph

```java
List<List<Integer>> g = new ArrayList<>();
void build() {
    for (int i = 0; i < n; i++) g.add(new ArrayList<>());
    for (int[] e : edges) g.get(e[0]).add(e[1]);
}
void dfs(int u, boolean[] vis) {
    vis[u] = true;
    for (int v : g.get(u)) if (!vis[v]) dfs(v, vis);
}
void bfs(int src, boolean[] vis) {
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(src);
    vis[src] = true;
    while (!q.isEmpty())
        for (int v : g.get(q.poll()))
            if (!vis[v]) { vis[v] = true; q.offer(v); }
}
int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
void topo(int[] indeg) {                            // Kahn
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
    while (!q.isEmpty())
        for (int v : g.get(q.poll())) if (--indeg[v] == 0) q.offer(v);
}
// Dijkstra: pq of {dist, node}; skip if d > dist[node]; relax and offer
int find(int[] p, int i) { return p[i] == i ? i : (p[i] = find(p, p[i])); }   // [+] DSU
void union(int[] p, int i, int j) { p[find(p, i)] = find(p, j); }             // [+] DSU
```

[Full: Graphs](10-Graphs.md)

## Binary Search

```java
int lo = 0, hi = nums.length - 1;              // exact match
while (lo <= hi) {
    int md = lo + (hi - lo) / 2;
    if (nums[md] == target) break;
    if (nums[md] < target) lo = md + 1;
    else hi = md - 1;
}
int l = 0, h = nums.length;                    // lower bound
while (l < h) {
    int md = l + (h - l) / 2;
    if (nums[md] < target) l = md + 1;         // [+] use <= for upper bound
    else h = md;
}
// answer search: if (feasible(md)) { ans = md; hi = md - 1; } else lo = md + 1;
```

[Full: Binary Search, Two Pointers, Sliding Window](12-BinarySearch-TwoPointers-SlidingWindow.md)

## Two Pointers

```java
int l = 0, r = nums.length - 1;                // opposite ends (sorted)
while (l < r) {
    int sum = nums[l] + nums[r];
    if (sum == target) break;
    if (sum < target) l++;
    else r--;
}
int write = 0;                                 // slow / fast
for (int read = 0; read < nums.length; read++)
    if (nums[read] != target) nums[write++] = nums[read];
```

## Sliding Window

```java
int sum = 0, best = 0;
for (int i = 0; i < nums.length; i++) {        // [+] fixed size k
    sum += nums[i];
    if (i >= k) sum -= nums[i - k];
    if (i >= k - 1) best = Math.max(best, sum);
}
Map<Integer, Integer> win = new HashMap<>();
int l = 0, longest = 0;                        // variable size
for (int i = 0; i < nums.length; i++) {
    win.put(nums[i], win.getOrDefault(nums[i], 0) + 1);
    while (win.get(nums[i]) > k) { win.put(nums[l], win.get(nums[l]) - 1); l++; }
    longest = Math.max(longest, i - l + 1);
}
```

## Recursion

```java
double power(double b, long e) {               // e >= 0
    if (e == 0) return 1;                      // base case
    double half = power(b, e / 2);
    return e % 2 == 0 ? half * half : b * half * half;
}
```

## Backtracking

```java
void subsets(int i, List<Integer> cur, List<List<Integer>> res) {
    if (i == nums.length) { res.add(new ArrayList<>(cur)); return; }
    cur.add(nums[i]);
    subsets(i + 1, cur, res);
    cur.remove(cur.size() - 1);
    subsets(i + 1, cur, res);
}
void combine(int start, int size, List<Integer> cur, List<List<Integer>> res) {
    if (cur.size() == size) { res.add(new ArrayList<>(cur)); return; }
    for (int v = start; v <= n; v++) {
        cur.add(v);
        combine(v + 1, size, cur, res);
        cur.remove(cur.size() - 1);
    }
}
void permute(int idx, List<List<Integer>> res) {
    if (idx == nums.length) {
        List<Integer> p = new ArrayList<>();
        for (int v : nums) p.add(v);
        res.add(p);
        return;
    }
    for (int i = idx; i < nums.length; i++) {
        swap(idx, i);
        permute(idx + 1, res);
        swap(idx, i);
    }
}
void swap(int i, int j) { int t = nums[i]; nums[i] = nums[j]; nums[j] = t; }
```

[Full: Recursion and Backtracking](11-Recursion-Backtracking.md)

## Dynamic Programming

```java
int[] memo = new int[100];
int climb(int i) {                              // [+] memo (0 = not computed)
    if (i <= 1) return 1;
    if (memo[i] != 0) return memo[i];
    return memo[i] = climb(i - 1) + climb(i - 2);
}
void knapsack(int[] dp, int cost, int val) {    // 0/1: capacity downward
    for (int c = dp.length - 1; c >= cost; c--) dp[c] = Math.max(dp[c], dp[c - cost] + val);
}
void space() {
    int[] row = new int[cols];                  // rolling row
    row[0] = 1;
    for (int i = 0; i < rows; i++)
        for (int j = 1; j < cols; j++) row[j] += row[j - 1];
    int[] inf = new int[n];
    Arrays.fill(inf, Integer.MAX_VALUE);
    int[][] table = new int[rows][cols];
}
```

[Full: Dynamic Programming](13-Dynamic-Programming.md)

## Math and Char

```java
int hi = Math.max(x, k), lo = Math.min(x, k), ab = Math.abs(x);
double rt = Math.sqrt(x), pw = Math.pow(x, 2), up = Math.ceil((double) x / k);
int ceilDiv = (x + k - 1) / k;
int big = Integer.MAX_VALUE, small = Integer.MIN_VALUE;
long prod = (long) x * k;
final int MOD = 1_000_000_007;
boolean alnum = Character.isLetterOrDigit(ch);
char low = Character.toLowerCase(ch);
int digit = ch - '0', pos = ch - 'a', ones = Integer.bitCount(x);
boolean digitQ = Character.isDigit(ch);        // [+]
int wrapped = Math.floorMod(x, k);             // [+]
```

[Full: Java Fundamentals](01-Java-Fundamentals.md)

## Input Size to Complexity

Rule of thumb (**additional**), assuming about 10⁸ simple operations per second.

| Max n | Target complexity |
|---|---|
| 10–12 | O(n!) |
| 20–25 | O(2^n) |
| 500 | O(n³) |
| 5,000 | O(n²) |
| 10⁵–10⁶ | O(n log n) or O(n) |
| 10⁹ and above | O(log n) or O(1) |

## Comparison Tables

### Array vs ArrayList

| | Array | ArrayList |
|---|---|---|
| Size | Fixed | Grows |
| Primitives | Yes | No (boxed) |
| Length | `a.length` | `l.size()` |
| Access | `a[i]` | `l.get(i)` |
| Update | `a[i] = v` | `l.set(i, v)` |
| Sort | `Arrays.sort(a)` | `Collections.sort(l)` |

### HashMap vs HashSet

| | HashMap | HashSet |
|---|---|---|
| Stores | Key → value | Unique elements |
| Add | `put(k, v)` | `add(x)` |
| Check | `containsKey(k)` | `contains(x)` |
| Use for | Counts, indexes | Seen / duplicates |
| Average access | O(1) | O(1) |

### Stack vs Queue vs Deque

| | Stack | Queue | Deque |
|---|---|---|---|
| Order | LIFO | FIFO | Both ends |
| Add | `push` | `offer` | `offerFirst` / `offerLast` |
| Remove | `pop` | `poll` | `pollFirst` / `pollLast` |
| View | `peek` | `peek` | `peekFirst` / `peekLast` |
| Recommended class | `ArrayDeque` | `ArrayDeque` | `ArrayDeque` |

### String vs StringBuilder

| | String | StringBuilder |
|---|---|---|
| Mutable | No | Yes |
| Concatenate in loop | O(n²) total | O(n) total |
| Equality | `a.equals(b)` | `a.toString().equals(b.toString())` |
| Reverse | No method | `reverse()` |

### Min Heap vs Max Heap

| | Min Heap | Max Heap |
|---|---|---|
| Create | `new PriorityQueue<>()` | `new PriorityQueue<>(Comparator.reverseOrder())` |
| `peek()` | Smallest | Largest |
| k-th element | k-th largest (size k) | k-th smallest (size k) |

### Comparable vs Comparator

| | Comparable | Comparator |
|---|---|---|
| Method | `compareTo(o)` | `compare(a, b)` |
| Defined | Inside the class | Outside / lambda |
| Orders per type | One | Many |
| Package | `java.lang` | `java.util` |

### BFS vs DFS

| | BFS | DFS |
|---|---|---|
| Structure | Queue | Recursion / stack |
| Best for | Unweighted shortest path, levels | Paths, cycles, components, backtracking |
| Time | O(V + E) | O(V + E) |
| Space | O(width), up to O(V) | O(height), up to O(V) |

### Recursion vs Iteration

| | Recursion | Iteration |
|---|---|---|
| State | Call stack | Variables / explicit stack |
| Risk | `StackOverflowError` on deep input | Infinite loop |
| Best for | Trees, backtracking | Linear scans, bottom-up DP |

### Arrays.sort() vs Collections.sort()

| | `Arrays.sort()` | `Collections.sort()` |
|---|---|---|
| Input | Arrays | Lists |
| Algorithm | Dual-pivot quicksort (primitives), TimSort (objects) | TimSort |
| Stable | Objects only | Yes |
| Comparator | Object arrays only | Yes |
| Worst case | Primitives: O(n²) is possible on adversarial input | O(n log n) |
