# Linked Lists

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Basics:** [ListNode Structure and Creation](#listnode-structure-and-creation) · [Traversal and Size](#traversal-and-size) · [Build from Array](#build-from-array)
- **Modify:** [Dummy Node](#dummy-node) · [Insertion](#insertion) · [Delete Next Node](#delete-next-node) · [Delete Given Node (No Head)](#delete-given-node-no-head) · [Delete by Value](#delete-by-value) · [Reverse Linked List](#reverse-linked-list) · [Reverse in K-Group](#reverse-in-k-group)
- **Slow and Fast Pointers:** [Middle Node](#middle-node) · [Cycle Detection](#cycle-detection) · [Cycle Start Node](#cycle-start-node) · [Remove N-th from End](#remove-n-th-from-end)
- **Merge and Split:** [Merge Two Sorted Lists](#merge-two-sorted-lists) · [Merge K Lists (Pairwise)](#merge-k-lists-pairwise) · [Merge K Lists with PriorityQueue](#merge-k-lists-with-priorityqueue) · [Merge Sort a Linked List](#merge-sort-a-linked-list) · [Odd-Even / Partition into Two Chains](#odd-even--partition-into-two-chains) · [Intersection of Two Lists](#intersection-of-two-lists)

## Basics
### ListNode Structure and Creation

**USED IN MY SOLUTIONS** · #2, #86

**Syntax:**

```java
class ListNode {                 // provided by LeetCode
    int val;
    ListNode next;
    ListNode() { }
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
```

### Traversal and Size

**USED IN MY SOLUTIONS** · #2, #61, #725

**Syntax:**

```java
int size(ListNode node) {
    int count = 0;
    for (; node != null; node = node.next) count++;
    return count;
}
```

**Complexity:** O(n)

### Build from Array

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
ListNode dummy = new ListNode(0), tail = dummy;
for (int v : nums) { tail.next = new ListNode(v); tail = tail.next; }
ListNode built = dummy.next;
```

**Complexity:** O(n)

## Modify
### Dummy Node

**USED IN MY SOLUTIONS** · #21, #86

**Syntax:**

```java
ListNode dummy = new ListNode(0);
dummy.next = head;
// ... modify ...
return dummy.next;
```

### Insertion

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
ListNode node = new ListNode(x);
node.next = head; head = node;        // at front

ListNode prev = head;                 // after prev
ListNode mid = new ListNode(x);
mid.next = prev.next;
prev.next = mid;
```

**Complexity:** O(1) once the position is known

### Delete Next Node

**USED IN MY SOLUTIONS** · #19, #2487

**Syntax:**

```java
prev.next = prev.next.next;
```

**Complexity:** O(1)

### Delete Given Node (No Head)

**USED IN MY SOLUTIONS** · #237

**Syntax:**

```java
node.val = node.next.val;
node.next = node.next.next;
```

**Note:** Cannot delete the tail this way.

**Complexity:** O(1)

### Delete by Value

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
ListNode dummy = new ListNode(0, head);
for (ListNode p = dummy; p.next != null; ) {
    if (p.next.val == target) p.next = p.next.next;
    else p = p.next;
}
head = dummy.next;
```

**Complexity:** O(n)

### Reverse Linked List

**USED IN MY SOLUTIONS** · #206, #234, #2487

**Syntax:**

```java
ListNode reverse(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}
```

**Complexity:** O(n) time, O(1) space

### Reverse in K-Group

**USED IN MY SOLUTIONS** · #25

**Syntax:**

```java
ListNode reverseKGroup(ListNode head, int k) {
    ListNode tail = head;
    for (int i = 0; i < k; i++) {
        if (tail == null) return head;
        tail = tail.next;
    }
    ListNode prev = null, cur = head;
    while (cur != tail) {
        ListNode next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    head.next = reverseKGroup(tail, k);
    return prev;
}
```

**Complexity:** O(n) time, O(n/k) stack

## Slow and Fast Pointers
### Middle Node

**USED IN MY SOLUTIONS** · #876, #234

**Syntax:**

```java
ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
return slow;            // second middle if even length
```

**Note:** For the first middle, start with `fast = head.next` (used in #148).

**Complexity:** O(n)

### Cycle Detection

**USED IN MY SOLUTIONS** · #141, #142

**Syntax:**

```java
ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
return false;
```

**Complexity:** O(n) time, O(1) space

### Cycle Start Node

**USED IN MY SOLUTIONS** · #142

**Syntax:**

```java
ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) { slow = slow.next; fast = fast.next; }
            return slow;
        }
    }
    return null;
}
```

**Complexity:** O(n)

### Remove N-th from End

**USED IN MY SOLUTIONS** · #19

**Syntax:**

```java
ListNode dummy = new ListNode(0, head), slow = dummy, fast = dummy;
for (int i = 0; i < n; i++) fast = fast.next;
while (fast.next != null) { slow = slow.next; fast = fast.next; }
slow.next = slow.next.next;
return dummy.next;
```

**Note:** The dummy removes the head-deletion special case.

**Complexity:** O(n)

## Merge and Split
### Merge Two Sorted Lists

**USED IN MY SOLUTIONS** · #21, #23

**Syntax:**

```java
ListNode merge(ListNode a, ListNode b) {
    ListNode dummy = new ListNode(-1), tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a != null ? a : b;
    return dummy.next;
}
```

**Complexity:** O(n + m)

### Merge K Lists (Pairwise)

**USED IN MY SOLUTIONS** · #23

**Syntax:**

```java
ListNode merge(ListNode a, ListNode b) {
    if (a == null) return b;
    if (b == null) return a;
    if (a.val <= b.val) { a.next = merge(a.next, b); return a; }
    b.next = merge(a, b.next);
    return b;
}
ListNode mergeKLists(ListNode[] lists) {
    if (lists.length == 0) return null;
    for (int step = 1; step < lists.length; step *= 2)
        for (int i = 0; i + step < lists.length; i += 2 * step)
            lists[i] = merge(lists[i], lists[i + step]);
    return lists[0];
}
```

**Note:** The recursive `merge` uses O(n) stack; use the iterative one above for long lists.

**Complexity:** O(N log k)

### Merge K Lists with PriorityQueue

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
    for (ListNode l : lists) if (l != null) heap.offer(l);
    ListNode dummy = new ListNode(0), tail = dummy;
    while (!heap.isEmpty()) {
        tail = tail.next = heap.poll();
        if (tail.next != null) heap.offer(tail.next);
    }
    return dummy.next;
}
```

**Complexity:** O(N log k)

### Merge Sort a Linked List

**USED IN MY SOLUTIONS** · #148

**Syntax:**

```java
ListNode sortList(ListNode head) {
    if (head == null || head.next == null) return head;
    ListNode slow = head, fast = head.next;
    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
    ListNode right = slow.next;
    slow.next = null;
    ListNode a = sortList(head), b = sortList(right);
    ListNode dummy = new ListNode(0), tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a != null ? a : b;
    return dummy.next;
}
```

**Complexity:** O(n log n)

### Odd-Even / Partition into Two Chains

**USED IN MY SOLUTIONS** · #86

**Syntax:**

```java
ListNode small = new ListNode(0), big = new ListNode(0);
ListNode s1 = small, b1 = big;
for (ListNode p = head; p != null; p = p.next) {
    if (p.val < x) s1 = s1.next = p;
    else b1 = b1.next = p;
}
b1.next = null;
s1.next = big.next;
return small.next;
```

**Complexity:** O(n)

### Intersection of Two Lists

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
ListNode getIntersection(ListNode a, ListNode b) {
    ListNode p = a, q = b;
    while (p != q) {
        p = p == null ? b : p.next;
        q = q == null ? a : q.next;
    }
    return p;
}
```

**Note:** O(1)-space alternative to your HashSet and length-difference versions of #160.

**Complexity:** O(n + m)
