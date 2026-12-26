# Complete Notes: Time Complexity & Space Complexity (DSA)

# 1. What is Time Complexity?

Time Complexity tells how the running time of an algorithm grows as the input size (n) increases.

It does NOT measure actual seconds.  
It measures the number of operations performed.

Example:

```java
for(int i=0; i<n; i++){
    System.out.println(i);
}
```

Operations = n

Time Complexity = O(n)

---

# 2. What is Space Complexity?

Space Complexity is the extra memory used by an algorithm.

It includes:

- Variables
    
- Arrays
    
- HashMaps
    
- Stacks
    
- Queues
    
- Recursion Stack
    
- Dynamic Memory
    

It does NOT include the input itself.

Example:

```java
int sum = 0;
```

Only one variable.

Space = O(1)

---

# 3. Big O Cheat Sheet

O(1) Constant  
O(log n) Logarithmic  
O(√n) Square Root  
O(n) Linear  
O(n log n) Linearithmic  
O(n²) Quadratic  
O(n³) Cubic  
O(2ⁿ) Exponential  
O(n!) Factorial

Best to Worst:

O(1)  
↓  
O(log n)  
↓  
O(√n)  
↓  
O(n)  
↓  
O(n log n)  
↓  
O(n²)  
↓  
O(n³)  
↓  
O(2ⁿ)  
↓  
O(n!)

---

# 4. Rules of Big O

Rule 1: Ignore Constants

5n  
100n  
1000n

All become

O(n)

Example

```java
for(int i=0;i<100*n;i++)
```

Time = O(n)

---

Rule 2: Ignore Smaller Terms

n²+n

↓

O(n²)

n³+n²+n

↓

O(n³)

Always keep the dominant term.

---

# 5. Single Loop

```java
for(int i=0;i<n;i++)
```

Runs n times.

Time = O(n)

Space = O(1)

---

# 6. Nested Loops

```java
for(int i=0;i<n;i++)
    for(int j=0;j<n;j++)
```

Operations

n × n

Time = O(n²)

---

Three loops

```java
for(...)
    for(...)
        for(...)
```

Time

n × n × n

O(n³)

---

# 7. Sequential Loops

```java
for(...)
```

O(n)

Then

```java
for(...)
```

O(n)

Total

O(n+n)

↓

O(2n)

↓

O(n)

---

# 8. Different Loop Sizes

```java
for(i=0;i<n;i++)
    for(j=0;j<m;j++)
```

Complexity

O(nm)

---

# 9. Loop Variable Changes

Case 1

```java
i++
```

Complexity

O(n)

---

Case 2

```java
i--
```

Complexity

O(n)

---

Case 3

```java
i+=2
```

Still

O(n)

---

Case 4

```java
i*=2
```

Example

1

2

4

8

16

32

...

Time

O(log n)

---

Case 5

```java
i/=2
```

Time

O(log n)

---

# 10. While Loop

```java
while(n>0){
    n--;
}
```

Time

O(n)

---

```java
while(n>1){
    n/=2;
}
```

Time

O(log n)

---

# 11. Square Root Loop

```java
for(int i=1;i*i<=n;i++)
```

Runs

√n

Time

O(√n)

---

# 12. Binary Search

Every iteration divides the array into half.

n

↓

n/2

↓

n/4

↓

n/8

↓

...

Height

log₂n

Time

O(log n)

Space

Iterative = O(1)

Recursive = O(log n)

---

# 13. Recursion Basics

Whenever you see recursion ask these three questions.

Question 1

How many recursive calls?

Question 2

How much does the input shrink?

Question 3

How much extra work is done besides recursive calls?

These three questions are enough to solve almost every recursion complexity.

---

# 14. Recursion Pattern 1

```java
fun(n){
    if(n==0) return;

    fun(n-1);
}
```

Recurrence

T(n)=T(n-1)+1

Depth

n

Time

O(n)

Space

O(n)

---

# 15. Recursion Pattern 2

```java
fun(n){
    if(n==1) return;

    fun(n/2);
}
```

Recurrence

T(n)=T(n/2)+1

Depth

log n

Time

O(log n)

Space

O(log n)

Example

Binary Search

---

# 16. Recursion Pattern 3

```java
fun(n){
    if(n==0) return;

    fun(n-1);

    fun(n-1);
}
```

Recurrence

T(n)=2T(n-1)+1

Depth

n

Tree

2 branches

Time

O(2ⁿ)

Space

O(n)

Example

Naive recursion

---

# 17. Recursion Pattern 4

```java
fun(n){
    if(n==1) return;

    fun(n/2);

    fun(n/2);
}
```

Recurrence

T(n)=2T(n/2)+1

Recursion Tree

Level 0

1 node

Level 1

2 nodes

Level 2

4 nodes

...

Last level

n nodes

Total nodes

1+2+4+...+n

≈2n

Time

O(n)

Space

Depth

log n

Space

O(log n)

---

# 18. Merge Sort

```java
mergeSort(arr){

mergeSort(left);

mergeSort(right);

merge(left,right);

}
```

Recurrence

T(n)=2T(n/2)+n

Why?

Two recursive calls

Merge operation takes O(n)

Each level

Costs O(n)

Number of levels

log n

Total

O(n log n)

Space

O(n)

---

# 19. Quick Sort

Average

O(n log n)

Worst

O(n²)

Space

Average

O(log n)

Worst

O(n)

---

# 20. Fibonacci Recursion

```java
fib(n){

fib(n-1);

fib(n-2);

}
```

Recurrence

T(n)=T(n-1)+T(n-2)

Time

O(2ⁿ)

Space

O(n)

---

# 21. Master Theorem

General Recurrence

T(n)=aT(n/b)+f(n)

Where

a = number of recursive calls

b = divide factor

f(n)=extra work

Examples

Binary Search

T(n)=T(n/2)+1

↓

O(log n)

Merge Sort

T(n)=2T(n/2)+n

↓

O(n log n)

Only divide

T(n)=2T(n/2)+1

↓

O(n)

---

# 22. How to Analyze Any Recursive Function

STEP 1

Count recursive calls.

STEP 2

See how input size decreases.

STEP 3

Find extra work done.

STEP 4

Write recurrence.

STEP 5

Draw recursion tree if needed.

STEP 6

Find

Levels

×

Cost per level

Done.

---

# 23. How to Calculate Recursive Space Complexity

Only recursion depth matters.

NOT total recursive calls.

Example

```java
fun(n){
    fun(n-1);
}
```

Stack

fun(5)

↓

fun(4)

↓

fun(3)

↓

fun(2)

↓

fun(1)

Depth

5

Space

O(n)

---

Example

```java
fun(n){
    fun(n/2);
}
```

Depth

log n

Space

O(log n)

---

Example

```java
fun(n){
    fun(n/2);
    fun(n/2);
}
```

Even though many calls exist,

Only one path remains in stack.

Depth

log n

Space

O(log n)

---

# 24. Array Complexities

Access

O(1)

Search

O(n)

Insert at End

O(1)

Insert at Beginning

O(n)

Delete at End

O(1)

Delete at Beginning

O(n)

---

# 25. Linked List Complexities

Search

O(n)

Insert Head

O(1)

Insert Tail (with tail pointer)

O(1)

Delete Head

O(1)

Delete Tail

O(n)

---

# 26. Stack

Push

O(1)

Pop

O(1)

Peek

O(1)

---

# 27. Queue

Enqueue

O(1)

Dequeue

O(1)

Peek

O(1)

---

# 28. HashMap

Insert

Average

O(1)

Search

Average

O(1)

Delete

Average

O(1)

Worst

O(n)

---

# 29. Heap

Insert

O(log n)

Delete

O(log n)

Peek

O(1)

---

# 30. BST

Balanced

Search

O(log n)

Insert

O(log n)

Delete

O(log n)

Worst

O(n)

---

# 31. DFS

Time

O(V+E)

Space

O(V)

---

# 32. BFS

Time

O(V+E)

Space

O(V)

---

# 33. Sorting Algorithms

Bubble Sort

Best

O(n)

Average

O(n²)

Worst

O(n²)

---

Selection Sort

Best

O(n²)

Average

O(n²)

Worst

O(n²)

---

Insertion Sort

Best

O(n)

Average

O(n²)

Worst

O(n²)

---

Merge Sort

Best

O(n log n)

Average

O(n log n)

Worst

O(n log n)

---

Quick Sort

Best

O(n log n)

Average

O(n log n)

Worst

O(n²)

---

Heap Sort

Best

O(n log n)

Average

O(n log n)

Worst

O(n log n)

---

# 34. Complexity Identification Cheat Sheet

Pattern

for(i++)

↓

O(n)

---

Pattern

for(i*=2)

↓

O(log n)

---

Pattern

Nested loops

↓

Multiply

---

Pattern

Sequential loops

↓

Add

---

Pattern

One recursion

n-1

↓

O(n)

---

Pattern

One recursion

n/2

↓

O(log n)

---

Pattern

Two recursion

n-1

↓

O(2ⁿ)

---

Pattern

Two recursion

n/2

↓

O(n)

---

Pattern

Merge Sort

↓

O(n log n)

---

Pattern

Divide by constant

↓

Think Logarithm

---

Pattern

Double recursive calls

↓

Think Tree

---

Pattern

Extra work every level

↓

Multiply by number of levels

---

# 35. Golden Rules (Must Remember)

1. Ignore constants.
    
2. Ignore smaller terms.
    
3. Nested loops multiply.
    
4. Sequential loops add.
    
5. i*=2 or n/=2 usually means O(log n).
    
6. One recursive call → Follow recursion depth.
    
7. Multiple recursive calls → Draw recursion tree.
    
8. Extra work outside recursion changes the answer.
    
9. Recursive Space = Maximum recursion depth.
    
10. Time Complexity = Total work done.
    
11. Space Complexity = Maximum extra memory used.
    
12. Whenever confused, write the recurrence relation first.
    
13. If recursion is:
    

- One call + half input → O(log n)
    
- One call + reduce by one → O(n)
    
- Two calls + half input + no work → O(n)
    
- Two calls + half input + merge → O(n log n)
    
- Two calls + reduce by one → O(2ⁿ)
    

Following these rules will allow you to analyze the time and space complexity of almost every loop, recursive function, sorting algorithm, graph traversal, and DSA problem encountered in interviews or competitive programming.

---
# Recursion Tree Complexity - Final Notes

## Step 1: Draw the Recursion Tree

For every recursive function, identify:

1. Branch Factor (How many recursive calls?)
    
2. Depth (How many levels?)
    
3. Work Done at Each Node
    

---

# Rule 1: If Every Node Does O(1) Work

Use:

```text
Time Complexity ≈ Total Number of Nodes
```

And

```text
Total Nodes ≈ (Branch Factor)^(Depth)
```

## Example 1

```java
fun(n){
    if(n==0) return;

    fun(n-1);
    fun(n-1);
}
```

Branch Factor:

```text
2
```

Depth:

```text
n
```

Complexity:

```text
2^n
```

Answer:

```text
O(2^n)
```

---

## Example 2

```java
fun(n){
    if(n==1) return;

    fun(n/2);
    fun(n/2);
}
```

Branch Factor:

```text
2
```

Depth:

```text
log n
```

Complexity:

```text
2^(log n)
```

Using identity:

```text
2^(log₂n) = n
```

Answer:

```text
O(n)
```

---

# Important Condition

The formula

```text
(Branch Factor)^(Depth)
```

works ONLY when each node performs constant work.

Examples:

```java
fun(n){
    fun(n-1);
    fun(n-1);
}
```

```java
fun(n){
    fun(n/2);
    fun(n/2);
}
```

because each node only makes recursive calls.

---

# Rule 2: If Each Node Does Additional Work

Do NOT use:

```text
(Branch Factor)^(Depth)
```

directly.

Instead use:

```text
Cost Per Level × Number Of Levels
```

or

```text
Recurrence Relation
```

---

# Example: Merge Sort

```java
mergeSort(arr){

    mergeSort(left);

    mergeSort(right);

    merge(left,right);
}
```

Recurrence:

```text
T(n)=2T(n/2)+n
```

---

## Level 0

Nodes:

```text
1
```

Size:

```text
n
```

Cost:

```text
n
```

---

## Level 1

Nodes:

```text
2
```

Size of each:

```text
n/2
```

Cost:

```text
2 × n/2 = n
```

---

## Level 2

Nodes:

```text
4
```

Size of each:

```text
n/4
```

Cost:

```text
4 × n/4 = n
```

---

## General Level k

Nodes:

```text
2^k
```

Size of each subproblem:

```text
n / 2^k
```

Work at that level:

```text
2^k × (n / 2^k)

= n
```

So every level costs:

```text
n
```

---

## Number Of Levels

```text
n
n/2
n/4
n/8
...
1
```

Levels:

```text
log n
```

---

## Final Complexity

```text
Cost Per Level × Levels

= n × log n
```

Answer:

```text
O(n log n)
```

---

# Quick Decision Rule

Whenever you see recursion ask:

## Question 1

Does every node do only constant work?

Examples:

```java
fun(n){
    fun(n-1);
}
```

```java
fun(n){
    fun(n/2);
    fun(n/2);
}
```

YES

Then:

```text
Time Complexity ≈ Number Of Nodes

≈ (Branch Factor)^(Depth)
```

---

## Question 2

Does every node process part of the input?

Examples:

```java
merge()
```

```java
loop over current subarray
```

```java
copy array
```

```java
count nodes in current subtree
```

YES

Then:

```text
Do NOT use only

(Branch Factor)^(Depth)
```

Use:

```text
Cost Per Level × Levels
```

or

```text
Recurrence Relation
```

---

# Ultimate Cheat Sheet

## One Recursive Call

```java
fun(n-1)
```

Depth:

```text
n
```

Time:

```text
O(n)
```

---

## One Recursive Call

```java
fun(n/2)
```

Depth:

```text
log n
```

Time:

```text
O(log n)
```

---

## Two Recursive Calls

```java
fun(n-1);
fun(n-1);
```

Branch:

```text
2
```

Depth:

```text
n
```

Time:

```text
O(2^n)
```

---

## Two Recursive Calls

```java
fun(n/2);
fun(n/2);
```

Branch:

```text
2
```

Depth:

```text
log n
```

Time:

```text
O(2^(log n))

= O(n)
```

---

## Merge Sort

```java
mergeSort(n/2);
mergeSort(n/2);

merge();
```

Cost Per Level:

```text
n
```

Levels:

```text
log n
```

Time:

```text
O(n log n)
```

---

# Golden Rule

If Node Cost = O(1)

```text
Count Nodes

≈ (Branch Factor)^(Depth)
```

If Node Cost Depends On Input Size

```text
Use

Cost Per Level × Levels
```

This rule correctly analyzes almost every recursion tree in DSA and interviews.