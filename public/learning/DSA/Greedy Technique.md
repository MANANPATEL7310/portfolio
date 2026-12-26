# GREEDY ALGORITHM - COMPLETE NOTES

===========================================================
1. WHAT IS A GREEDY ALGORITHM?
===========================================================

A Greedy Algorithm builds the solution step-by-step by making the best
possible choice at the current moment without reconsidering previous choices.

Unlike Dynamic Programming, Greedy never goes back to change an earlier decision.

Idea:

Current Best Choice
        ↓
Hope it leads to Global Best Solution

Greedy works only when the problem satisfies certain properties.

-----------------------------------------------------------
Example
-----------------------------------------------------------

Suppose you have coins:

1, 2, 5, 10

Need to make 18.

Greedy picks

10 → Remaining 8
5  → Remaining 3
2  → Remaining 1
1

Total = 4 coins

This is optimal.

===========================================================
2. WHEN DOES GREEDY WORK?
===========================================================

A problem can be solved by Greedy if it satisfies BOTH properties.

-----------------------------------------------------------
1. Greedy Choice Property
-----------------------------------------------------------

Making the locally optimal choice always leads to the globally optimal solution.

Example:
Activity Selection

Choosing the activity that finishes earliest allows maximum remaining activities.

-----------------------------------------------------------
2. Optimal Substructure
-----------------------------------------------------------

After making one decision,
the remaining problem should also be optimally solvable.

===========================================================
3. HOW TO IDENTIFY A GREEDY PROBLEM
===========================================================

Ask these questions.

✓ Can I make one decision and never change it?

✓ Is there a natural ordering?
   - smallest
   - largest
   - earliest finish
   - highest profit
   - shortest interval

✓ Does taking the best current option reduce the remaining problem?

✓ Is backtracking unnecessary?

If YES
→ Greedy is probably possible.

===========================================================
4. GENERAL GREEDY TEMPLATE
===========================================================

Step 1
Sort the data.

Step 2
Choose the best candidate.

Step 3
Update answer.

Step 4
Ignore impossible choices.

Repeat.

Pseudo

Sort()

for(each element)
{
    if(canTake)
    {
        take
        update
    }
}

===========================================================
5. COMMON SORTING CRITERIA
===========================================================

Activity Selection
→ Sort by ending time

Meeting Rooms
→ Sort by start time

Merge Intervals
→ Sort by start

Job Scheduling
→ Sort by profit

Fractional Knapsack
→ Sort by value/weight ratio

Minimum Arrows
→ Sort by ending point

Gas Station
→ Traverse

Jump Game
→ Traverse

===========================================================
6. MOST COMMON GREEDY PATTERNS
===========================================================

Pattern 1
Select Maximum Non-overlapping Intervals

Examples

Activity Selection

Non-overlapping Intervals

Maximum Pair Chain

Minimum Arrows

Logic

Sort by ending time.

Take earliest finishing interval.

If next interval starts after previous ends

Take it.

Time

O(n log n)

-----------------------------------------------------------

Pattern 2
Merge Intervals

Sort by starting time.

Compare with previous interval.

If overlap

Merge.

Else

Add new interval.

===========================================================

Pattern 3
Minimum Number of Intervals

Examples

Video Stitching

Minimum Taps

Choose the interval that extends the farthest.

===========================================================

Pattern 4
Jump Greedy

Examples

Jump Game

Jump Game II

Maintain farthest reachable position.

===========================================================

Pattern 5
Profit Maximization

Examples

Job Scheduling

IPO

Course Schedule III

Sort according to profit/deadline.

Use Priority Queue.

===========================================================

Pattern 6
String Greedy

Examples

Partition Labels

Remove Duplicate Letters

Monotone Increasing Digits

===========================================================
7. HOW TO RECOGNIZE THE SORTING ORDER
===========================================================

Question says

Maximum activities

↓

Sort by end.

----------------------------------

Minimum overlap

↓

Sort by end.

----------------------------------

Merge intervals

↓

Sort by start.

----------------------------------

Insert interval

↓

Sort by start.

----------------------------------

Maximum profit

↓

Sort by profit.

----------------------------------

Fractional Knapsack

↓

Sort by value/weight.

----------------------------------

Earliest deadline

↓

Sort by deadline.

===========================================================
8. ACTIVITY SELECTION
===========================================================

Goal

Select maximum non-overlapping activities.

Sort

Ending time

Take first activity.

Whenever

start >= previousEnd

Take activity.

Complexity

O(n log n)

===========================================================
9. FRACTIONAL KNAPSACK
===========================================================

Sort

Value/Weight descending.

Take complete item if possible.

Else

Take fraction.

Greedy works because fractions are allowed.

Time

O(n log n)

===========================================================
10. HUFFMAN CODING
===========================================================

Repeatedly choose

Two minimum frequencies.

Merge them.

Insert back.

Use Priority Queue.

Complexity

O(n log n)

===========================================================
11. JOB SEQUENCING
===========================================================

Sort

Profit descending.

Place every job in latest available slot.

Data Structure

Array or Disjoint Set.

===========================================================
12. GAS STATION
===========================================================

Maintain

Current Fuel

Total Fuel

If current becomes negative

Restart from next station.

===========================================================
13. JUMP GAME
===========================================================

Maintain

Maximum Reach

If current index > maxReach

Impossible.

Else

Update

maxReach=max(maxReach,i+nums[i])

===========================================================
14. JUMP GAME II
===========================================================

Maintain

currentEnd

farthest

Whenever reach currentEnd

Increase jump.

===========================================================
15. MERGE INTERVALS
===========================================================

Sort by start.

Current interval

↓

Overlap?

Yes

Merge

No

Push previous interval.

===========================================================
16. NON-OVERLAPPING INTERVALS
===========================================================

Sort by end.

Keep interval ending earliest.

Remove overlapping intervals.

Equivalent to

Maximum Activity Selection.

===========================================================
17. MINIMUM ARROWS
===========================================================

Sort by end.

Shoot arrow at earliest end.

All overlapping balloons burst.

===========================================================
18. PARTITION LABELS
===========================================================

Find last occurrence of every character.

Expand current partition.

Whenever current index equals farthest occurrence

Partition complete.

===========================================================
19. VIDEO STITCHING
===========================================================

Sort clips.

At every step

Choose clip reaching farthest.

Same logic as

Minimum Taps.

===========================================================
20. COURSE SCHEDULE III
===========================================================

Sort by deadline.

Take every course.

If total time exceeds deadline

Remove longest duration course.

Use Max Heap.

===========================================================
21. IPO
===========================================================

Sort projects by capital.

Add all affordable projects.

Choose maximum profit.

Priority Queue.

===========================================================
22. INTERVAL GREEDY CHEAT SHEET
===========================================================

Need maximum intervals

↓

Sort by end.

----------------------------------

Need minimum removals

↓

Sort by end.

----------------------------------

Need merge

↓

Sort by start.

----------------------------------

Need intersection

↓

Sort by start.

----------------------------------

Need minimum arrows

↓

Sort by end.

----------------------------------

Need meeting rooms

↓

Sort by start.

===========================================================
23. GREEDY VS DYNAMIC PROGRAMMING
===========================================================

Greedy

Chooses best current option.

Never changes decision.

Fast.

Less memory.

May fail if greedy choice isn't globally optimal.

----------------------------------

Dynamic Programming

Checks many possibilities.

Stores states.

Guaranteed optimal when applicable.

Slower.

===========================================================
24. COMMON DATA STRUCTURES USED
===========================================================

Arrays

Sorting

Priority Queue

Max Heap

Min Heap

Stack

Queue

HashMap

Disjoint Set

===========================================================
25. HOW TO SOLVE A GREEDY QUESTION
===========================================================

Step 1

Read carefully.

Ask

What am I maximizing/minimizing?

----------------------------------

Step 2

Can I sort?

----------------------------------

Step 3

Find best local decision.

----------------------------------

Step 4

Prove

Why is this decision always safe?

----------------------------------

Step 5

Choose data structure.

----------------------------------

Step 6

Traverse.

===========================================================
26. SAFE CHOICE PROOF (INTERVIEW)
===========================================================

Most greedy interview questions require explaining WHY your choice is safe.

Typical proof

"Choosing the interval with the earliest finish time leaves the maximum
remaining time for future intervals."

This is called the

Exchange Argument.

===========================================================
27. EXCHANGE ARGUMENT
===========================================================

Suppose another optimal solution chooses a different interval.

Replace it with our greedy choice.

If the solution remains optimal,

our greedy choice is correct.

Many greedy proofs use this technique.

===========================================================
28. GREEDY RED FLAGS
===========================================================

If the problem asks

Number of ways

All possibilities

Minimum over every subset

Maximum after many choices

Optimal path among many routes

State depends on previous choices

Then Greedy usually DOES NOT work.

Think about

Dynamic Programming

Backtracking

Graph Algorithms

===========================================================
29. MOST IMPORTANT GREEDY PROBLEMS (LEETCODE)
===========================================================

Easy
----
55  Jump Game
252 Meeting Rooms
455 Assign Cookies

Medium
--------
45   Jump Game II
56   Merge Intervals
57   Insert Interval
435  Non-overlapping Intervals
452  Minimum Number of Arrows to Burst Balloons
621  Task Scheduler
646  Maximum Length of Pair Chain
763  Partition Labels
986  Interval List Intersections
1024 Video Stitching
1229 Meeting Scheduler
1288 Remove Covered Intervals
1326 Minimum Number of Taps
1353 Maximum Number of Events

Hard
------
630  Course Schedule III
2402 Meeting Rooms III
2054 Two Best Non-overlapping Events

===========================================================
30. GREEDY INTERVIEW CHECKLIST
===========================================================

✔ Can I sort?

✔ What should I sort by?

✔ Why is this sorting correct?

✔ What is the greedy choice?

✔ Can I prove it?

✔ What data structure is needed?

✔ Is the decision irreversible?

✔ Is there an exchange argument?

✔ Does greedy always give the optimum?

===========================================================
31. GOLDEN RULES
===========================================================

32. Most interval problems start with sorting.

33. Earliest finish time is usually the key to maximum non-overlapping selections.

34. Earliest start time is usually used for merging intervals.

35. Highest value/weight ratio → Fractional Knapsack.

36. Highest profit → Job Scheduling.

37. Priority Queue is very common in greedy.

38. Always ask:
   "If I make this choice now, will I ever regret it?"

39. If the answer is "No", Greedy is often the correct approach.

===========================================================
FINAL GREEDY THINKING PROCESS
===========================================================

Read Problem
      │
      ▼
Can I sort?
      │
      ▼
Choose sorting criteria
      │
      ▼
Find best local decision
      │
      ▼
Can this decision never hurt future choices?
      │
      ▼
YES
      │
      ▼
Implement Greedy
      │
      ▼
Need Heap/Stack/Queue?
      │
      ▼
Traverse once
      │
      ▼
Answer

===========================================================



---

# A Rule You'll Remember Forever

Whenever you see an interval problem, first ask:

### **Am I trying to combine intervals?**

➡️ Sort by **start**.

Examples:

- Merge Intervals
- Insert Interval
- Meeting Rooms (checking overlap)

### **Am I trying to select the maximum number of intervals (or remove the minimum)?**

➡️ Sort by **end**.

Examples:

- Activity Selection
- Non-overlapping Intervals
- Minimum Number of Arrows to Burst Balloons


---

# Greedy Sorting Strategy for Interval Problems (Master Notes)

## ⭐ The Biggest Mistake

Many people think:

> "Greedy interval problems are solved by sorting by start time."

or

> "Greedy interval problems are solved by sorting by end time."

Both are **incorrect**.

The correct question is:

> **What greedy decision am I making?**

The sorting order is chosen so that the greedy decision becomes correct and easy to make.

---

# Step 1: Identify the Goal

Before writing any code, ask:

### ❓What is the goal of this problem?

There are mainly two types of interval problems.

---

# Type 1: Merge / Combine Intervals

Goal:

- Merge overlapping intervals
    
- Insert an interval
    
- Find the union of intervals
    
- Detect overlaps while scanning
    

Examples:

- Merge Intervals (LC 56)
    
- Insert Interval (LC 57)
    
- Meeting Rooms (LC 252)
    
- Meeting Rooms II (related)
    

### Sorting

```text
Sort by START time
```

### Why?

After sorting,

```text
start1 <= start2 <= start3 <= ...
```

Every new interval starts after (or at) the previous one.

This means:

- The merged interval's **start never changes**.
    
- Only the ending point may extend.
    

So the greedy step becomes:

```java
currentEnd = Math.max(currentEnd, nextEnd);
```

Only one value changes.

Very simple.

---

### Example

Input

```text
[1,4]
[2,5]
[7,9]
```

Sorted by start

```text
[1,4]
[2,5]
[7,9]
```

Processing

```text
[1,4]
```

↓

```text
[2,5]
```

Overlap

↓

Merge

```text
[1,5]
```

↓

```text
[7,9]
```

No overlap.

Final

```text
[1,5]
[7,9]
```

---

### Why not sort by end?

Example

```text
[2,3]
[1,4]
```

Sorted by end

```text
[2,3]
[1,4]
```

Now the second interval actually starts before the first one.

After merging

```text
[1,4]
```

Notice

```text
mergedStart = min(2,1)
```

The start changed.

Your invariant is broken.

The left-to-right scan is no longer natural.

Although an end-sorted solution can sometimes be made to work with additional logic, it is **not the clean greedy strategy**.

---

# Type 2: Select Intervals

Goal:

Choose the maximum number of intervals.

Equivalent problems:

- Activity Selection
    
- Remove Minimum Overlapping Intervals
    
- Burst Balloons
    
- Interval Scheduling
    

Examples:

- Activity Selection
    
- LC 435 Non-overlapping Intervals
    
- LC 452 Minimum Number of Arrows to Burst Balloons
    

### Sorting

```text
Sort by END time
```

---

### Why?

Greedy idea:

> Choose the interval that finishes first.

Because

- It occupies the least amount of timeline.
    
- It leaves maximum room for future intervals.
    

This greedy choice can be proven to always lead to the optimal answer.

---

### Example

```text
[1,100]
[2,3]
[4,5]
[6,7]
```

Sort by start

```text
[1,100]
[2,3]
[4,5]
[6,7]
```

Greedy picks

```text
[1,100]
```

Answer

```text
1 interval
```

Wrong.

---

Sort by end

```text
[2,3]
[4,5]
[6,7]
[1,100]
```

Pick

```text
[2,3]
```

↓

```text
[4,5]
```

↓

```text
[6,7]
```

Answer

```text
3 intervals
```

Optimal.

---

# The Real Concept

Sorting is **not** the greedy algorithm.

Sorting simply exposes the data in an order that makes the greedy decision possible.

Always ask:

> **What local decision is safest?**

Then choose the sorting order that allows you to make that decision at every step.

---

# How to Decide the Sorting Key

Whenever you see a greedy problem, ask these three questions.

### Question 1

What am I optimizing?

Examples

- Merge intervals?
    
- Maximum activities?
    
- Minimum removals?
    
- Maximum profit?
    

---

### Question 2

What is the greedy decision?

Examples

- Earliest finish?
    
- Earliest start?
    
- Highest profit?
    
- Highest value/weight?
    
- Largest reachable index?
    

---

### Question 3

What sorting order makes that greedy decision available first?

That becomes your sorting key.

---

# Interval Problem Classification

## Merge / Combine Problems

Goal

```text
Build the union of intervals.
```

Sorting

```text
START time
```

Reason

```text
Process intervals from left to right.
```

Examples

- Merge Intervals
    
- Insert Interval
    
- Meeting Rooms (checking overlaps)
    

---

## Selection Problems

Goal

```text
Choose the maximum compatible intervals.
```

Sorting

```text
END time
```

Reason

```text
Finish earliest to leave maximum room for future intervals.
```

Examples

- Activity Selection
    
- Non-overlapping Intervals
    
- Burst Balloons
    

---

# Other Common Greedy Sorting Strategies

|Problem|Sort By|Why?|
|---|---|---|
|Merge Intervals|Start|Scan left to right and merge|
|Insert Interval|Start|Merge in chronological order|
|Meeting Rooms|Start|Detect overlaps while scanning|
|Activity Selection|End|Leave maximum remaining time|
|Non-overlapping Intervals|End|Keep maximum intervals|
|Burst Balloons|End|Shoot at the earliest possible end|
|Job Sequencing|Profit (Descending)|Take highest reward first|
|Fractional Knapsack|Value / Weight (Descending)|Maximum value per unit weight|
|Car Fleet|Position (Descending)|Process cars nearest to target first|
|Huffman Coding|Frequency (Ascending)|Merge smallest frequencies first (Min Heap)|

---

# The Golden Rule

**Never memorize:**

- "Interval problems → sort by start."
    
- "Greedy problems → sort by end."
    

Instead memorize this:

> **The sorting key is chosen to make the greedy choice safe.**

If your goal is to **combine intervals**, process them from **left to right**, so sort by **start**.

If your goal is to **select the maximum number of intervals**, choose the interval that **finishes earliest**, so sort by **end**.

---

# 10-Second Interview Trick

Whenever you face a new greedy interval problem, immediately ask:

✅ **Am I combining intervals?**

→ Sort by **START**

OR

✅ **Am I selecting intervals?**

→ Sort by **END**

This single question is enough to solve the vast majority of interval-based greedy problems correctly.