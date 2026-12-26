# Stack, Queue and Deque

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Stack:** [Stack push(), pop(), peek()](#stack-push-pop-peek) · [Stack using Deque](#stack-using-deque)
- **Queue:** [Queue offer(), poll(), peek()](#queue-offer-poll-peek) · [Queue using ArrayDeque](#queue-using-arraydeque) · [Queue of int[] (Grid BFS)](#queue-of-int-grid-bfs)
- **Deque:** [addFirst(), addLast(), removeFirst(), removeLast()](#addfirst-addlast-removefirst-removelast) · [offer / poll / peek Variants](#offer--poll--peek-variants)
- **Design Patterns:** [Stack using Queue](#stack-using-queue) · [Queue using Two Stacks](#queue-using-two-stacks) · [Min Stack](#min-stack) · [Circular Queue](#circular-queue)
- **Stack Patterns:** [Valid Parentheses](#valid-parentheses) · [Next Greater Element (Monotonic Stack)](#next-greater-element-monotonic-stack) · [Previous / Next Smaller Index](#previous--next-smaller-index) · [Sliding Window Maximum (Monotonic Deque)](#sliding-window-maximum-monotonic-deque)

## Stack
### Stack push(), pop(), peek()

**USED IN MY SOLUTIONS** · #20, #32

**Syntax:**

```java
Stack<Integer> st = new Stack<>();
st.push(1);
int top = st.peek();
int out = st.pop();
boolean empty = st.isEmpty();
```

**Note:** `peek`/`pop` on an empty `Stack` throws.

**Complexity:** O(1)

### Stack using Deque

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Deque<Integer> st = new ArrayDeque<>();
st.push(1);                 // addFirst
int top = st.peek();        // peekFirst
int out = st.pop();         // removeFirst
```

**Note:** Preferred over `Stack`; `ArrayDeque` rejects `null`.

**Complexity:** O(1) amortized

## Queue
### Queue offer(), poll(), peek()

**USED IN MY SOLUTIONS** · #102, #547, #933

**Syntax:**

```java
Queue<Integer> q = new LinkedList<>();
q.offer(1);                 // or q.add(1)
int front = q.peek();
int out = q.poll();         // or q.remove()
int size = q.size();
boolean empty = q.isEmpty();
```

**Note:** On empty: `poll`/`peek` return `null`, `remove`/`element` throw.

**Complexity:** O(1)

### Queue using ArrayDeque

**USED IN MY SOLUTIONS** · #802

**Syntax:**

```java
Queue<Integer> q = new ArrayDeque<>();
q.offer(1);
int out = q.poll();
```

**Complexity:** O(1) amortized

### Queue of int[] (Grid BFS)

**USED IN MY SOLUTIONS** · #994

**Syntax:**

```java
Queue<int[]> q = new LinkedList<>();
q.offer(new int[] {r, c});
int[] cell = q.poll();
```

## Deque
### addFirst(), addLast(), removeFirst(), removeLast()

**USED IN MY SOLUTIONS** · #103, #239

**Syntax:**

```java
Deque<Integer> d = new LinkedList<>();
d.addLast(1);
d.addFirst(0);
int head = d.getFirst();
int tail = d.getLast();
d.removeFirst();
d.removeLast();
```

**Complexity:** O(1)

### offer / poll / peek Variants

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
Deque<Integer> d = new ArrayDeque<>();
d.offerFirst(1);
d.offerLast(2);
Integer a1 = d.peekFirst(), a2 = d.peekLast();    // null if empty
Integer p1 = d.pollFirst(), p2 = d.pollLast();
```

**Complexity:** O(1) amortized

## Design Patterns
### Stack using Queue

**USED IN MY SOLUTIONS** · #225

**Syntax:**

```java
class MyStack {
    private Queue<Integer> q = new ArrayDeque<>();

    public void push(int x) {
        q.offer(x);
        for (int i = q.size(); i > 1; i--) q.offer(q.poll());
    }
    public int pop() { return q.poll(); }
    public int top() { return q.peek(); }
    public boolean empty() { return q.isEmpty(); }
}
```

**Note:** Single-queue form; #225 does the same with two queues.

**Complexity:** push O(n), others O(1)

### Queue using Two Stacks

**USED IN MY SOLUTIONS** · #232

**Syntax:**

```java
class MyQueue {
    private Stack<Integer> in = new Stack<>(), out = new Stack<>();

    public void push(int x) { in.push(x); }
    public int pop() { peek(); return out.pop(); }
    public int peek() {
        if (out.isEmpty())
            while (!in.isEmpty()) out.push(in.pop());
        return out.peek();
    }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}
```

**Complexity:** O(1) amortized

### Min Stack

**USED IN MY SOLUTIONS** · #155

**Syntax:**

```java
class MinStack {
    private Stack<int[]> st = new Stack<>();     // {value, minSoFar}

    public void push(int v) {
        int min = st.isEmpty() ? v : Math.min(v, st.peek()[1]);
        st.push(new int[] {v, min});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}
```

**Complexity:** O(1) per operation

### Circular Queue

**USED IN MY SOLUTIONS** · #622

**Syntax:**

```java
front = (front + 1) % size;
rear = (rear + 1) % size;
boolean full = (rear + 1) % size == front;
```

## Stack Patterns
### Valid Parentheses

**USED IN MY SOLUTIONS** · #20

**Syntax:**

```java
Deque<Character> st = new ArrayDeque<>();
for (char c : s.toCharArray()) {
    if (c == '(') st.push(')');
    else if (c == '[') st.push(']');
    else if (c == '{') st.push('}');
    else if (st.isEmpty() || st.pop() != c) return false;
}
return st.isEmpty();
```

**Note:** Compact form of your #20 logic.

**Complexity:** O(n)

### Next Greater Element (Monotonic Stack)

**USED IN MY SOLUTIONS** · #496, #503

**Syntax:**

```java
int n = nums.length;
int[] res = new int[n];
Deque<Integer> st = new ArrayDeque<>();      // values
for (int i = 2 * n - 1; i >= 0; i--) {       // 2n for circular
    while (!st.isEmpty() && st.peek() <= nums[i % n]) st.pop();
    res[i % n] = st.isEmpty() ? -1 : st.peek();
    st.push(nums[i % n]);
}
```

**Complexity:** O(n)

### Previous / Next Smaller Index

**USED IN MY SOLUTIONS** · #84, #907

**Syntax:**

```java
int n = nums.length;
int[] prev = new int[n], next = new int[n];
Arrays.fill(prev, -1);
Arrays.fill(next, n);
Deque<Integer> st = new ArrayDeque<>();      // indices
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && nums[st.peek()] >= nums[i]) next[st.pop()] = i;
    if (!st.isEmpty()) prev[i] = st.peek();
    st.push(i);
}
```

**Note:** One-pass form; with duplicates, `next` is "smaller or equal". Largest rectangle: `nums[i] * (next[i] - prev[i] - 1)`.

**Complexity:** O(n)

### Sliding Window Maximum (Monotonic Deque)

**USED IN MY SOLUTIONS** · #239

**Syntax:**

```java
int[] res = new int[nums.length - k + 1];
Deque<Integer> dq = new ArrayDeque<>();      // indices, values decreasing
for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.offerLast(i);
    if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
}
```

**Complexity:** O(n)
