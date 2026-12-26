# PERMUTATION & COMBINATION WITH RECURSION — COMPLETE DSA + MATHEMATICAL INTUITION NOTES

# 1. INTRODUCTION

In DSA and Recursion,  
many problems are based on:

1. Permutation
    
2. Combination
    
3. Counting Recursion / Recurrence Relations
    

Students usually get confused because recursion is used in all of them.

Important:

Recursion = Technique

Permutation / Combination = Problem Types

---

---

# 2. PERMUTATION

# Definition

Permutation means:  
Arrangement of elements where ORDER MATTERS.

Example:

12 and 21 are DIFFERENT permutations.

---

# Mathematical Intuition

Suppose we have 3 elements:

A B C

Question:  
How many ways can we arrange them?

---

# Step-by-Step Thinking

For first position:

We can place:  
A or B or C

So:  
3 choices

---

After placing first element:

Remaining:  
2 elements

Second position:  
2 choices

---

Third position:  
1 choice

---

# Total Ways

Using multiplication principle:

3 × 2 × 1

= 6

This is:

3!

---

# Factorial

n! means:

n × (n-1) × (n-2) × ... × 1

Example:

5!

= 5 × 4 × 3 × 2 × 1

= 120

---

# General Formula

# Permutation of n distinct elements

n!

---

# Permutation When Choosing r Elements from n

Suppose:

We have n elements  
and choose only r positions.

Formula:

{}^nP_r = \frac{n!}{(n-r)!}

---

# Why This Formula Works

Example:

Choose and arrange 2 elements from:

A B C

First position:  
3 choices

Second position:  
2 choices

Total:

3 × 2 = 6

Formula:

3P2

= 3! / (3-2)!

= 3! / 1!

= 6

---

# Example

Elements:  
1 2 3

Permutations:

123  
132  
213  
231  
312  
321

Total:

3!

= 6

---

# Key Observation

In permutation:

Position matters.

---

# Important DSA Problems

1. Generate all permutations
    
2. Next permutation
    
3. String rearrangement
    
4. Anagrams
    
5. Seating arrangement
    
6. N-Queens (placement based)
    

---

# Recursion Thinking in Permutation

At every position:

Try every unused element.

---

# Recursion Tree

For [1,2,3]

```
                []
        /         |         \
       1          2          3
    /     \    /     \    /     \
   2       3  1       3  1       2
```

---

# Main Pattern

choose  
recurse  
unchoose

This is called:

# Backtracking

---

# Basic Code

```java
import java.util.*;

public class Main {

    public static void permute(int[] arr,
                               boolean[] used,
                               List<Integer> current) {

        if(current.size() == arr.length) {
            System.out.println(current);
            return;
        }

        for(int i=0; i<arr.length; i++) {

            if(used[i]) continue;

            used[i] = true;
            current.add(arr[i]);

            permute(arr, used, current);

            current.remove(current.size()-1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {

        int[] arr = {1,2,3};

        permute(arr,
                new boolean[arr.length],
                new ArrayList<>());
    }
}
```

---

# Time Complexity

At each level:

n choices  
then n-1  
then n-2

So:

n!

---

---

# 3. COMBINATION

# Definition

Combination means:  
Selection where ORDER DOES NOT MATTER.

Example:

12 and 21 are SAME combination.

---

# Mathematical Intuition

Suppose we have:

A B C

Question:  
How many ways can we choose 2 elements?

---

Possible selections:

AB  
AC  
BC

NOT:

BA

Because order does not matter.

---

# Total Formula

{}^nC_r = \frac{n!}{r!(n-r)!}

---

# Why This Formula Works

First:  
Take all permutations.

nPr

But in combinations,  
different order should NOT be counted separately.

---

# Example

Suppose:

AB and BA

Both are same combination.

But permutation counts both.

---

# So We Divide By Extra Arrangements

For r selected elements:

They can arrange among themselves in:

r!

ways

So:

Combination formula becomes:

nPr / r!

---

# Derivation

{}^nC_r = \frac{{}^nP_r}{r!}

Substitute:

{}^nC_r = \frac{n!}{r!(n-r)!}

---

# Example

Choose 2 from 3:

3C2

= 3! / (2! × 1!)

= (3×2×1)/(2×1)

= 3

---

# Combinations

AB  
AC  
BC

---

# Key Observation

In combination:

Selection matters  
Position does NOT matter.

---

# Important DSA Problems

1. Subsets
    
2. Combination Sum
    
3. Pick K elements
    
4. Power Set
    
5. Include/Exclude
    
6. Target Sum
    

---

# Recursion Thinking

At every element:

2 choices:

1. Take it
    
2. Skip it
    

---

# Recursion Tree

For [1,2]

```
                []
             /      \
            1        -
          /   \       \
         2     -       2
```

---

# Main Pattern

take  
don't take

This is:

# Include / Exclude Recursion

---

# Basic Code

```java
import java.util.*;

public class Main {

    public static void combination(int[] arr,
                                   int index,
                                   List<Integer> current) {

        if(index == arr.length) {
            System.out.println(current);
            return;
        }

        // include
        current.add(arr[index]);
        combination(arr, index+1, current);

        // exclude
        current.remove(current.size()-1);
        combination(arr, index+1, current);
    }

    public static void main(String[] args) {

        int[] arr = {1,2,3};

        combination(arr,
                    0,
                    new ArrayList<>());
    }
}
```

---

# Time Complexity

At every element:  
2 choices

Include or Exclude

So:

2^n

---

---

# 4. RELATION BETWEEN PERMUTATION & COMBINATION

# Main Difference

Permutation:  
Order matters

Combination:  
Order does not matter

---

# Relationship Formula

{}^nP_r = {}^nC_r \times r!

---

# Meaning

First:  
Choose r elements

Then:  
Arrange them

---

# Example

Choose 2 from A B C

Combinations:

AB  
AC  
BC

Total:  
3

---

Each combination can arrange in:

2!

ways

Example:

AB → AB BA

So total permutations:

3 × 2

= 6

---

---

# 5. DIFFERENCE TABLE

|Feature|Permutation|Combination|
|---|---|---|
|Order Matters|Yes|No|
|Main Idea|Arrangement|Selection|
|Formula|nPr|nCr|
|Formula Value|n!/(n-r)!|n!/(r!(n-r)!)|
|Recursion Type|Backtracking|Include/Exclude|
|Time Complexity|O(n!)|O(2^n)|
|Main Question|Where to place?|Which to choose?|

---

---

# 6. WHAT ABOUT TILING / FRIEND PAIRING?

These are NOT pure permutation/combination.

These are:

# Counting Recursion Problems

---

# Main Thinking

At every step:  
How many choices exist?

---

---

# 7. TILING PROBLEM

Problem:  
Tile 2×n board using 2×1 tiles.

---

# Choices

1. Vertical tile
    
2. Horizontal tile
    

---

# Recurrence

f(n)=f(n-1)+f(n-2)

---

# Why?

Case 1:  
Place vertical tile

Remaining:  
f(n-1)

---

Case 2:  
Place two horizontal tiles

Remaining:  
f(n-2)

---

Total:

f(n-1)+f(n-2)

---

# Relation to Fibonacci

Same recurrence as Fibonacci.

---

---

# 8. FRIENDS PAIRING PROBLEM

Each friend has 2 choices:

1. Stay single
    
2. Pair with someone
    

---

# Recurrence

f(n)=f(n-1)+(n-1)f(n-2)

---

# Explanation

Case 1:  
Friend remains single

Remaining:  
f(n-1)

---

Case 2:  
Friend pairs

Choices:  
(n-1)

Remaining:  
f(n-2)

---

Total:

f(n-1)+(n-1)f(n-2)

---

---

# 9. MOST IMPORTANT RECURSION PATTERNS

# A. Backtracking Pattern

Used in:  
Permutation  
N-Queens  
Sudoku

```java
choose
recurse
unchoose
```

---

# B. Include/Exclude Pattern

Used in:  
Subsets  
Combination Sum  
Power Set

```java
take current
skip current
```

---

# C. Recurrence Pattern

Used in:  
Tiling  
Climbing Stairs  
Fibonacci

```java
f(n)=f(n-1)+f(n-2)
```

---

---

# 10. GOLDEN MEMORY TRICKS

# Permutation

Think:

"Where should I place elements?"

Arrangement problem.

---

# Combination

Think:

"Which elements should I choose?"

Selection problem.

---

# Counting Recursion

Think:

"How many valid ways can choices happen?"

---

---

# 11. FINAL QUICK REVISION

# Order matters?

→ Permutation

# Order does not matter?

→ Combination

# Only counting ways?

→ Recurrence / DP recursion

---

# FINAL FORMULAS

Permutation:

{}^nP_r = \frac{n!}{(n-r)!}

Combination:

{}^nC_r = \frac{n!}{r!(n-r)!}

Relationship:

{}^nP_r = {}^nC_r \times r!

---

END OF NOTES