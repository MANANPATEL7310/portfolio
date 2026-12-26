# Graphs

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Representation:** [Adjacency List (List of Lists)](#adjacency-list-list-of-lists) · [Adjacency List (Array of Lists)](#adjacency-list-array-of-lists) · [Weighted Adjacency List](#weighted-adjacency-list) · [Adjacency Matrix Traversal](#adjacency-matrix-traversal) · [Build Adjacency Matrix](#build-adjacency-matrix)
- **Traversal:** [BFS](#bfs) · [DFS](#dfs) · [Count Connected Components](#count-connected-components) · [Visited HashSet](#visited-hashset) · [All Paths (Backtracking DFS)](#all-paths-backtracking-dfs) · [Clone Graph](#clone-graph)
- **Grid Graphs:** [4-Direction DFS (Flood Fill)](#4-direction-dfs-flood-fill) · [Direction Arrays](#direction-arrays) · [Multi-Source BFS](#multi-source-bfs)
- **Cycles, Coloring, Ordering:** [Directed Cycle Detection (DFS + Path Array)](#directed-cycle-detection-dfs--path-array) · [Undirected Cycle Detection](#undirected-cycle-detection) · [Bipartite Coloring](#bipartite-coloring) · [Topological Sort (DFS Post-Order)](#topological-sort-dfs-post-order) · [Topological Sort (Kahn BFS)](#topological-sort-kahn-bfs)
- **Shortest Paths:** [Dijkstra](#dijkstra) · [Bellman-Ford Style Relaxation](#bellman-ford-style-relaxation) · [Floyd-Warshall (All Pairs)](#floyd-warshall-all-pairs)
- **Union-Find and MST:** [Union-Find / DSU](#union-find--dsu) · [Kruskal MST](#kruskal-mst)
- **Advanced (Trees):** [Binary Lifting LCA](#binary-lifting-lca) · [Fenwick Tree (BIT)](#fenwick-tree-bit)

## Representation
### Adjacency List (List of Lists)

**USED IN MY SOLUTIONS** · #743, #787, #802

**Syntax:**

```java
List<List<Integer>> g = new ArrayList<>();
for (int i = 0; i < n; i++) g.add(new ArrayList<>());
for (int[] e : edges) {
    g.get(e[0]).add(e[1]);
    g.get(e[1]).add(e[0]);       // omit if directed
}
```

**Complexity:** O(V + E)

### Adjacency List (Array of Lists)

**USED IN MY SOLUTIONS** · #207, #886, #1971

**Syntax:**

```java
List<Integer>[] g = new ArrayList[n];
for (int i = 0; i < n; i++) g[i] = new ArrayList<>();
for (int[] e : edges) g[e[0]].add(e[1]);
```

**Note:** Gives an unchecked warning; it still compiles and runs.

**Complexity:** O(V + E)

### Weighted Adjacency List

**USED IN MY SOLUTIONS** · #743

**Syntax:**

```java
List<List<int[]>> g = new ArrayList<>();
for (int i = 0; i < n; i++) g.add(new ArrayList<>());
for (int[] e : edges) g.get(e[0]).add(new int[] {e[1], e[2]});   // {to, weight}
```

**Complexity:** O(V + E)

### Adjacency Matrix Traversal

**USED IN MY SOLUTIONS** · #547

**Syntax:**

```java
for (int next = 0; next < matrix.length; next++)
    if (matrix[u][next] == 1 && !visited[next]) { }
```

**Complexity:** O(V²) for a full traversal

### Build Adjacency Matrix

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int[][] mat = new int[n][n];
for (int[] e : edges) mat[e[0]][e[1]] = mat[e[1]][e[0]] = 1;
```

**Complexity:** O(V² + E)

## Traversal
### BFS

**USED IN MY SOLUTIONS** · #547, #841, #1971

**Syntax:**

```java
void bfs(List<Integer>[] g, int src, boolean[] visited) {
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(src);
    visited[src] = true;                 // mark when enqueued
    while (!q.isEmpty()) {
        int cur = q.poll();
        for (int next : g[cur])
            if (!visited[next]) { visited[next] = true; q.offer(next); }
    }
}
```

**Complexity:** O(V + E)

### DFS

**USED IN MY SOLUTIONS** · #1971, #3310

**Syntax:**

```java
void dfs(List<Integer>[] g, int u, boolean[] visited) {
    visited[u] = true;
    for (int v : g[u])
        if (!visited[v]) dfs(g, v, visited);
}
```

**Complexity:** O(V + E)

### Count Connected Components

**USED IN MY SOLUTIONS** · #547

**Syntax:**

```java
boolean[] seen = new boolean[n];
int components = 0;
for (int i = 0; i < n; i++)
    if (!seen[i]) { components++; dfs(i, seen); }
```

**Complexity:** O(V + E)

### Visited HashSet

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
void dfs(int u, Map<Integer, List<Integer>> g, Set<Integer> seen) {
    if (!seen.add(u)) return;
    for (int v : g.getOrDefault(u, List.of())) dfs(v, g, seen);
}
```

**Note:** Use when node ids are sparse or not `0..n-1`.

### All Paths (Backtracking DFS)

**USED IN MY SOLUTIONS** · #797

**Syntax:**

```java
void allPaths(int[][] g, int u, List<Integer> path, List<List<Integer>> res) {
    if (u == g.length - 1) { res.add(new ArrayList<>(path)); return; }
    for (int v : g[u]) {
        path.add(v);
        allPaths(g, v, path, res);
        path.remove(path.size() - 1);
    }
}
```

**Complexity:** O(2^V × V) on a DAG

### Clone Graph

**USED IN MY SOLUTIONS** · #133

**Syntax:**

```java
Map<Node, Node> copies = new HashMap<>();
Node clone(Node node) {
    if (node == null) return null;
    if (copies.containsKey(node)) return copies.get(node);
    Node copy = new Node(node.val);
    copies.put(node, copy);
    for (Node nb : node.neighbors) copy.neighbors.add(clone(nb));
    return copy;
}
```

**Complexity:** O(V + E)

## Grid Graphs
### 4-Direction DFS (Flood Fill)

**USED IN MY SOLUTIONS** · #200, #695, #733

**Syntax:**

```java
void dfs(char[][] g, int r, int c) {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';                   // mark visited in place
    dfs(g, r + 1, c);
    dfs(g, r - 1, c);
    dfs(g, r, c + 1);
    dfs(g, r, c - 1);
}
```

**Complexity:** O(rows × cols)

### Direction Arrays

**USED IN MY SOLUTIONS** · #200, #695, #2596

**Syntax:**

```java
int[] dr = {-1, 1, 0, 0};
int[] dc = {0, 0, -1, 1};
for (int d = 0; d < 4; d++) {
    int nr = r + dr[d], nc = c + dc[d];
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) { }
}
int[][] knight = {{-2,-1},{-2,1},{2,-1},{2,1},{-1,-2},{-1,2},{1,-2},{1,2}};
```

### Multi-Source BFS

**USED IN MY SOLUTIONS** · #994

**Syntax:**

```java
Queue<int[]> q = new ArrayDeque<>();
int fresh = 0, minutes = 0;
for (int i = 0; i < rows; i++)
    for (int j = 0; j < cols; j++) {
        if (grid[i][j] == 2) q.offer(new int[] {i, j});
        else if (grid[i][j] == 1) fresh++;
    }
int[][] dirs = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
while (!q.isEmpty() && fresh > 0) {
    minutes++;
    for (int size = q.size(); size > 0; size--) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int x1 = cur[0] + d[0], y1 = cur[1] + d[1];
            if (x1 < 0 || x1 >= rows || y1 < 0 || y1 >= cols || grid[x1][y1] != 1) continue;
            grid[x1][y1] = 2;
            fresh--;
            q.offer(new int[] {x1, y1});
        }
    }
}
return fresh == 0 ? minutes : -1;
```

**Complexity:** O(rows × cols)

## Cycles, Coloring, Ordering
### Directed Cycle Detection (DFS + Path Array)

**USED IN MY SOLUTIONS** · #207, #210

**Syntax:**

```java
boolean hasCycle(List<Integer>[] g, int u, boolean[] vis, boolean[] path) {
    vis[u] = path[u] = true;
    for (int v : g[u]) {
        if (path[v]) return true;
        if (!vis[v] && hasCycle(g, v, vis, path)) return true;
    }
    path[u] = false;
    return false;
}
```

**Complexity:** O(V + E)

### Undirected Cycle Detection

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean cycle(List<Integer>[] g, int u, int parent, boolean[] vis) {
    vis[u] = true;
    for (int v : g[u]) {
        if (!vis[v]) { if (cycle(g, v, u, vis)) return true; }
        else if (v != parent) return true;
    }
    return false;
}
```

**Note:** Assumes no parallel edges.

**Complexity:** O(V + E)

### Bipartite Coloring

**USED IN MY SOLUTIONS** · #785, #886

**Syntax:**

```java
boolean paint(int[][] g, int u, int[] color) {     // fill color with -1 first
    for (int v : g[u]) {
        if (color[v] == -1) {
            color[v] = 1 - color[u];
            if (!paint(g, v, color)) return false;
        } else if (color[v] == color[u]) return false;
    }
    return true;
}
```

**Complexity:** O(V + E)

### Topological Sort (DFS Post-Order)

**USED IN MY SOLUTIONS** · #210

**Syntax:**

```java
// in DFS: after visiting all neighbours, ans.add(u)
// for edges (course -> prerequisite), ans is already a valid course order
// for edges (u before v), reverse it:
Collections.reverse(list);
```

**Complexity:** O(V + E)

### Topological Sort (Kahn BFS)

**USED IN MY SOLUTIONS** · #802

**Syntax:**

```java
int[] indeg = new int[n];
for (List<Integer> nbrs : adj) for (int v : nbrs) indeg[v]++;
Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
List<Integer> order = new ArrayList<>();
while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
}
boolean hasCycle = order.size() < n;
```

**Note:** #802 uses Kahn on the reversed graph to find safe nodes.

**Complexity:** O(V + E)

## Shortest Paths
### Dijkstra

**USED IN MY SOLUTIONS** · #743

**Syntax:**

```java
int[] dijkstra(List<List<int[]>> g, int src) {          // edge = {to, weight}
    int[] dist = new int[g.size()];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    pq.offer(new int[] {0, src});                        // {dist, node}
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue;
        for (int[] e : g.get(u)) {
            int nd = d + e[1];
            if (nd < dist[e[0]]) {
                dist[e[0]] = nd;
                pq.offer(new int[] {nd, e[0]});
            }
        }
    }
    return dist;
}
```

**Note:** Non-negative weights only.

**Complexity:** O((V + E) log V)

### Bellman-Ford Style Relaxation

**USED IN MY SOLUTIONS** · #1514

**Syntax:**

```java
long[] dist = new long[n];
Arrays.fill(dist, Long.MAX_VALUE);
dist[src] = 0;
for (int i = 0; i < n - 1; i++) {
    boolean updated = false;
    for (int[] e : edges)                    // {u, v, w}
        if (dist[e[0]] != Long.MAX_VALUE && dist[e[0]] + e[2] < dist[e[1]]) {
            dist[e[1]] = dist[e[0]] + e[2];
            updated = true;
        }
    if (!updated) break;
}
```

**Note:** #1514 applies the same loop to maximize probability.

**Complexity:** O(V × E)

### Floyd-Warshall (All Pairs)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
long INF = Long.MAX_VALUE / 4;
long[][] d = new long[n][n];
for (long[] row : d) Arrays.fill(row, INF);
for (int i = 0; i < n; i++) d[i][i] = 0;
for (int[] e : edges) d[e[0]][e[1]] = Math.min(d[e[0]][e[1]], e[2]);
for (int via = 0; via < n; via++)
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            d[i][j] = Math.min(d[i][j], d[i][via] + d[via][j]);
```

**Complexity:** O(V³)

## Union-Find and MST
### Union-Find / DSU

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
class DSU {
    int[] parent, size;
    int components;

    DSU(int n) {
        parent = new int[n];
        size = new int[n];
        components = n;
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    int find(int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }
    boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        size[a] += size[b];
        components--;
        return true;
    }
}
```

**Note:** `union` returning `false` means the edge closes a cycle.

**Complexity:** nearly O(1) amortized

### Kruskal MST

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int kruskal(int n, int[][] edges) {       // {u, v, w}, connected graph
    Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
    int[] p = new int[n];
    for (int i = 0; i < n; i++) p[i] = i;
    int cost = 0;
    for (int[] e : edges) {
        int a = find(p, e[0]), b = find(p, e[1]);
        if (a != b) { p[a] = b; cost += e[2]; }
    }
    return cost;
}
int find(int[] p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
```

**Complexity:** O(E log E)

## Advanced (Trees)
### Binary Lifting LCA

**USED IN MY SOLUTIONS** · #3841

**Syntax:**

```java
// up[k][u] = 2^k-th ancestor (-1 if none); parents must be filled before children
int lca(int u, int v, int[][] up, int[] depth) {
    if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
    for (int k = 0, diff = depth[u] - depth[v]; k < up.length; k++)
        if (((diff >> k) & 1) == 1) u = up[k][u];
    if (u == v) return u;
    for (int k = up.length - 1; k >= 0; k--)
        if (up[k][u] != up[k][v]) { u = up[k][u]; v = up[k][v]; }
    return up[0][u];
}
```

**Complexity:** O(n log n) build, O(log n) query

### Fenwick Tree (BIT)

**USED IN MY SOLUTIONS** · #3841

**Syntax:**

```java
class Fenwick {                      // XOR version, 1-indexed (as in #3841)
    int[] t;
    Fenwick(int n) { t = new int[n + 1]; }
    void update(int i, int val) { for (; i < t.length; i += i & -i) t[i] ^= val; }
    int query(int i) { int r = 0; for (; i > 0; i -= i & -i) r ^= t[i]; return r; }
}
```

**Note:** For range sums, replace `^=` with `+=`.

**Complexity:** O(log n)
