# LeetCode Java Templates

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Skeleton:** [Frequently Used Imports](#frequently-used-imports) · [class Solution and Method Signature](#class-solution-and-method-signature) · [Helper Method and Instance Field](#helper-method-and-instance-field)
- **Common Signatures:** [Array Input / Output](#array-input--output) · [List Input / Output](#list-input--output) · [ListNode Methods](#listnode-methods) · [TreeNode Methods](#treenode-methods) · [Graph Methods](#graph-methods) · [Design Problem Class](#design-problem-class)
- **Return Types:** [Common Returns](#common-returns) · [Nested ArrayList](#nested-arraylist) · [Pair without javafx](#pair-without-javafx)

## Skeleton
### Frequently Used Imports

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
import java.util.*;
import java.util.stream.*;
```

**Note:** LeetCode pre-imports these; add them when running locally.

### class Solution and Method Signature

**USED IN MY SOLUTIONS** · #1

**Syntax:**

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        return new int[] {};
    }
}
```

### Helper Method and Instance Field

**USED IN MY SOLUTIONS** · #104, #538

**Syntax:**

```java
class Solution {
    private int best = 0;                       // reset per object

    public int solve(int[] nums) {
        dfs(nums, 0);
        return best;
    }
    private void dfs(int[] nums, int i) { }
}
```

**Note:** Prefer instance fields over `static` so test cases do not share state.

## Common Signatures
### Array Input / Output

**USED IN MY SOLUTIONS** · #15, #56, #36

**Syntax:**

```java
public int solve(int[] nums) { return 0; }
public int[] solve(int[] nums, int k) { return new int[] {}; }
public int[][] merge(int[][] intervals) { return intervals; }
public void rotate(int[][] matrix) { }             // modify in place
public boolean isValid(char[][] board) { return true; }
public void reverseString(char[] s) { }
public List<String> solve(String[] words) { return new ArrayList<>(); }
```

### List Input / Output

**USED IN MY SOLUTIONS** · #841, #2897, #2913

**Syntax:**

```java
public int sumCounts(List<Integer> nums) { return 0; }
public boolean canVisit(List<List<Integer>> rooms) { return true; }
public List<List<String>> partition(String s) { return new ArrayList<>(); }
```

### ListNode Methods

**USED IN MY SOLUTIONS** · #21, #206, #725

**Syntax:**

```java
public ListNode reverseList(ListNode head) { return head; }
public ListNode mergeTwoLists(ListNode a, ListNode b) { return a; }
public ListNode[] splitListToParts(ListNode head, int k) { return new ListNode[k]; }
```

### TreeNode Methods

**USED IN MY SOLUTIONS** · #104, #100, #637

**Syntax:**

```java
public int maxDepth(TreeNode root) { return 0; }
public boolean isSameTree(TreeNode p, TreeNode q) { return true; }
public List<Double> averageOfLevels(TreeNode root) { return new ArrayList<>(); }
```

### Graph Methods

**USED IN MY SOLUTIONS** · #207, #743

**Syntax:**

```java
public boolean canFinish(int numCourses, int[][] prerequisites) { return true; }
public int networkDelayTime(int[][] times, int n, int k) { return -1; }
```

### Design Problem Class

**USED IN MY SOLUTIONS** · #703

**Syntax:**

```java
class KthLargest {
    public KthLargest(int k, int[] nums) { }
    public int add(int val) { return val; }
}
```

## Return Types
### Common Returns

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
return new int[] {-1, -1};
return new int[0];
return new int[0][];
return new ArrayList<>();
return "";
return -1;
return null;                      // ListNode / TreeNode
long total = 0L;
return (int) (total % 1_000_000_007);
```

### Nested ArrayList

**USED IN MY SOLUTIONS** · #102, #113

**Syntax:**

```java
List<List<Integer>> res = new ArrayList<>();
List<Integer> row = new ArrayList<>();
row.add(1);
res.add(new ArrayList<>(row));     // copy, not the reference
int v = res.get(0).get(0);
```

### Pair without javafx

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
record Point(int r, int c) { }            // Java 16+, has equals/hashCode
Set<Point> seen = new HashSet<>();
seen.add(new Point(1, 2));
int[] pair = {1, 2};
```

**Note:** #404 uses LeetCode's `Pair`, which plain JDK builds do not include; `record` or `int[]` is portable.
