# Trees and BST

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Structure and DFS:** [TreeNode Structure](#treenode-structure) · [Recursive DFS](#recursive-dfs) · [Inorder](#inorder) · [Preorder](#preorder) · [Postorder](#postorder) · [Iterative Inorder / Preorder](#iterative-inorder--preorder)
- **BFS:** [Level-Order (Queue Based)](#level-order-queue-based)
- **Depth, Balance, Diameter:** [Height / Max Depth](#height--max-depth) · [Balanced Check](#balanced-check) · [Diameter (Return Extra State)](#diameter-return-extra-state)
- **Paths:** [Root-to-Leaf Path Sum](#root-to-leaf-path-sum)
- **Construct and Transform:** [Invert / Compare / Mirror](#invert--compare--mirror) · [Build from Preorder + Inorder](#build-from-preorder--inorder) · [Sorted Array to Balanced BST](#sorted-array-to-balanced-bst)
- **Binary Search Tree:** [BST Search](#bst-search) · [BST Insertion](#bst-insertion) · [BST Deletion](#bst-deletion) · [BST Minimum and Maximum](#bst-minimum-and-maximum) · [Validate BST](#validate-bst) · [K-th Smallest](#k-th-smallest)
- **Lowest Common Ancestor:** [LCA in Binary Tree](#lca-in-binary-tree) · [LCA in BST](#lca-in-bst)
- **N-ary Tree:** [N-ary Traversal](#n-ary-traversal)

## Structure and DFS
### TreeNode Structure

**USED IN MY SOLUTIONS** · #108, #654

**Syntax:**

```java
class TreeNode {                 // provided by LeetCode
    int val;
    TreeNode left, right;
    TreeNode() { }
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val; this.left = left; this.right = right;
    }
}
```

### Recursive DFS

**USED IN MY SOLUTIONS** · #104, #226

**Syntax:**

```java
void dfs(TreeNode node) {
    if (node == null) return;
    dfs(node.left);
    dfs(node.right);
}
```

**Complexity:** O(n) time, O(h) space

### Inorder

**USED IN MY SOLUTIONS** · #94

**Syntax:**

```java
void inorder(TreeNode node, List<Integer> res) {
    if (node == null) return;
    inorder(node.left, res);
    res.add(node.val);
    inorder(node.right, res);
}
```

**Note:** Gives sorted order on a BST.

**Complexity:** O(n)

### Preorder

**USED IN MY SOLUTIONS** · #144

**Syntax:**

```java
void preorder(TreeNode node, List<Integer> res) {
    if (node == null) return;
    res.add(node.val);
    preorder(node.left, res);
    preorder(node.right, res);
}
```

**Complexity:** O(n)

### Postorder

**USED IN MY SOLUTIONS** · #145

**Syntax:**

```java
void postorder(TreeNode node, List<Integer> res) {
    if (node == null) return;
    postorder(node.left, res);
    postorder(node.right, res);
    res.add(node.val);
}
```

**Complexity:** O(n)

### Iterative Inorder / Preorder

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
List<Integer> inorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> st = new ArrayDeque<>();
    for (TreeNode cur = root; cur != null || !st.isEmpty(); cur = cur.right) {
        for (; cur != null; cur = cur.left) st.push(cur);
        cur = st.pop();
        res.add(cur.val);
    }
    return res;
}
List<Integer> preorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> st = new ArrayDeque<>();
    if (root != null) st.push(root);
    while (!st.isEmpty()) {
        TreeNode node = st.pop();
        res.add(node.val);
        if (node.right != null) st.push(node.right);
        if (node.left != null) st.push(node.left);
    }
    return res;
}
```

**Complexity:** O(n)

## BFS
### Level-Order (Queue Based)

**USED IN MY SOLUTIONS** · #102, #199, #515

**Syntax:**

```java
List<List<Integer>> res = new ArrayList<>();
if (root == null) return res;
Queue<TreeNode> q = new LinkedList<>();
q.offer(root);
while (!q.isEmpty()) {
    int size = q.size();
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
        TreeNode node = q.poll();
        level.add(node.val);
        if (node.left != null) q.offer(node.left);
        if (node.right != null) q.offer(node.right);
    }
    res.add(level);
}
return res;
```

**Note:** Right view: take `i == size - 1`. Zigzag: `addFirst`/`addLast` on a `Deque` level.

**Complexity:** O(n) time, O(width) space

## Depth, Balance, Diameter
### Height / Max Depth

**USED IN MY SOLUTIONS** · #104, #110

**Syntax:**

```java
int height(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}
```

**Complexity:** O(n)

### Balanced Check

**USED IN MY SOLUTIONS** · #110

**Syntax:**

```java
int check(TreeNode node) {           // -1 means unbalanced
    if (node == null) return 0;
    int l = check(node.left), r = check(node.right);
    if (l < 0 || r < 0 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
}
```

**Complexity:** O(n)

### Diameter (Return Extra State)

**USED IN MY SOLUTIONS** · #543

**Syntax:**

```java
int best = 0;
int depth(TreeNode node) {
    if (node == null) return 0;
    int l = depth(node.left), r = depth(node.right);
    best = Math.max(best, l + r);     // edges
    return 1 + Math.max(l, r);
}
```

**Note:** #543 returns an `Info` object instead of using a field; use `Info` when several values must travel up.

**Complexity:** O(n)

## Paths
### Root-to-Leaf Path Sum

**USED IN MY SOLUTIONS** · #112, #113

**Syntax:**

```java
void paths(TreeNode node, int remain, List<Integer> path, List<List<Integer>> res) {
    if (node == null) return;
    path.add(node.val);
    remain -= node.val;
    if (node.left == null && node.right == null && remain == 0)
        res.add(new ArrayList<>(path));
    paths(node.left, remain, path, res);
    paths(node.right, remain, path, res);
    path.remove(path.size() - 1);
}
```

**Complexity:** O(n²) worst case with copying

## Construct and Transform
### Invert / Compare / Mirror

**USED IN MY SOLUTIONS** · #100, #101, #226

**Syntax:**

```java
TreeNode invert(TreeNode n) {
    if (n == null) return null;
    TreeNode t = n.left;
    n.left = invert(n.right);
    n.right = invert(t);
    return n;
}
boolean same(TreeNode p, TreeNode q) {
    if (p == null || q == null) return p == q;
    return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);
}
boolean mirror(TreeNode p, TreeNode q) {
    if (p == null || q == null) return p == q;
    return p.val == q.val && mirror(p.left, q.right) && mirror(p.right, q.left);
}
```

**Complexity:** O(n)

### Build from Preorder + Inorder

**USED IN MY SOLUTIONS** · #105

**Syntax:**

```java
Map<Integer, Integer> pos = new HashMap<>();
int preIdx = 0;

TreeNode build(int[] preorder, int[] inorder) {
    for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);
    return build(preorder, 0, inorder.length - 1);
}
TreeNode build(int[] pre, int lo, int hi) {
    if (lo > hi) return null;
    TreeNode root = new TreeNode(pre[preIdx++]);
    int mid = pos.get(root.val);
    root.left = build(pre, lo, mid - 1);
    root.right = build(pre, mid + 1, hi);
    return root;
}
```

**Note:** For postorder + inorder, read from the end and build right before left (#106).

**Complexity:** O(n)

### Sorted Array to Balanced BST

**USED IN MY SOLUTIONS** · #108

**Syntax:**

```java
TreeNode toBST(int[] a, int lo, int hi) {
    if (lo > hi) return null;
    int mid = lo + (hi - lo) / 2;
    TreeNode node = new TreeNode(a[mid]);
    node.left = toBST(a, lo, mid - 1);
    node.right = toBST(a, mid + 1, hi);
    return node;
}
```

**Complexity:** O(n)

## Binary Search Tree
### BST Search

**USED IN MY SOLUTIONS** · #700

**Syntax:**

```java
TreeNode search(TreeNode root, int val) {
    while (root != null && root.val != val)
        root = val < root.val ? root.left : root.right;
    return root;
}
```

**Note:** Iterative form of your recursive #700.

**Complexity:** O(h)

### BST Insertion

**USED IN MY SOLUTIONS** · #701

**Syntax:**

```java
TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}
```

**Complexity:** O(h)

### BST Deletion

**USED IN MY SOLUTIONS** · #450

**Syntax:**

```java
TreeNode delete(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.val) root.left = delete(root.left, key);
    else if (key > root.val) root.right = delete(root.right, key);
    else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        TreeNode succ = root.right;
        while (succ.left != null) succ = succ.left;
        root.val = succ.val;
        root.right = delete(root.right, succ.val);
    }
    return root;
}
```

**Complexity:** O(h)

### BST Minimum and Maximum

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
TreeNode min(TreeNode n) { while (n.left != null) n = n.left; return n; }
TreeNode max(TreeNode n) { while (n.right != null) n = n.right; return n; }
```

**Note:** Pass a non-null node.

**Complexity:** O(h)

### Validate BST

**USED IN MY SOLUTIONS** · #98

**Syntax:**

```java
boolean valid(TreeNode node, long lo, long hi) {
    if (node == null) return true;
    if (node.val <= lo || node.val >= hi) return false;
    return valid(node.left, lo, node.val) && valid(node.right, node.val, hi);
}
// valid(root, Long.MIN_VALUE, Long.MAX_VALUE)
```

**Complexity:** O(n)

### K-th Smallest

**USED IN MY SOLUTIONS** · #230

**Syntax:**

```java
Deque<TreeNode> st = new ArrayDeque<>();
TreeNode cur = root;
while (cur != null || !st.isEmpty()) {
    for (; cur != null; cur = cur.left) st.push(cur);
    cur = st.pop();
    if (--k == 0) return cur.val;
    cur = cur.right;
}
```

**Note:** Iterative form of your recursive #230.

**Complexity:** O(h + k)

## Lowest Common Ancestor
### LCA in Binary Tree

**USED IN MY SOLUTIONS** · #236

**Syntax:**

```java
TreeNode lca(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode l = lca(root.left, p, q), r = lca(root.right, p, q);
    if (l != null && r != null) return root;
    return l != null ? l : r;
}
```

**Complexity:** O(n)

### LCA in BST

**USED IN MY SOLUTIONS** · #235

**Syntax:**

```java
TreeNode lcaBST(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else break;
    }
    return root;
}
```

**Complexity:** O(h)

## N-ary Tree
### N-ary Traversal

**USED IN MY SOLUTIONS** · #559, #589, #590

**Syntax:**

```java
void preorder(Node node, List<Integer> res) {
    if (node == null) return;
    res.add(node.val);
    for (Node child : node.children) preorder(child, res);
}
```

**Complexity:** O(n)
