# RECURSION + BACKTRACKING NOTES

# WHEN TO USE LOOP IN RECURSION

---

# 1. THE MOST IMPORTANT CONCEPT

The biggest confusion in recursion/backtracking is:

```text
When should we use direct recursive calls?
AND
When should we use loops inside recursion?
```

The answer is:

---

# GOLDEN RULE

## Use DIRECT recursive calls when choices are FIXED.

Example:

```java
yes
no
```

or

```java
left
right
```

Here number of choices is already known.

So we directly write recursive calls.

---

## Use LOOP when choices are VARIABLE or DYNAMIC.

Meaning:

```text
Try all possible options
```

At that point we do not know which choice to make.

So we use loop to explore all choices.

---

# 2. SUBSETS PROBLEM (FIXED CHOICES)

Question:

Find all subsets of a string.

Example:

```text
Input = "abc"

Output:
abc
ab
ac
a
bc
b
c
null
```

---

# CODE

```java
public static void findSubsets(String str, String ans, int i){

    // Base Case
    if(i == str.length()){

        if(ans.length() == 0){
            System.out.println("null");
        } else {
            System.out.println(ans);
        }

        return;
    }

    // YES Choice -> Include current character
    findSubsets(str, ans + str.charAt(i), i + 1);

    // NO Choice -> Exclude current character
    findSubsets(str, ans, i + 1);
}
```

---

# HOW THIS WORKS

At every character we have ONLY 2 CHOICES:

```text
1. Include character
2. Exclude character
```

Example:

For character 'a'

```text
Take 'a'
Do not take 'a'
```

These are FIXED choices.

So no loop is needed.

---

# RECURSION TREE

For "abc":

```text
                         ""
                    /          \
                  a              ""
               /     \         /    \
             ab       a       b      ""
            /  \     / \     / \    / \
         abc  ab   ac  a   bc  b   c  ""
```

At every level:

```text
ONLY 2 BRANCHES
```

So direct recursive calls are enough.

---

# IMPORTANT OBSERVATION

Subsets recursion follows:

```text
Take / Not Take Pattern
```

This is called:

```text
Binary Decision Recursion
```

Because every level has exactly 2 choices.

---

# TEMPLATE OF FIXED CHOICE RECURSION

```java
void solve(index){

    // Choice 1
    solve(index + 1);

    // Choice 2
    solve(index + 1);
}
```

---

# PROBLEMS USING THIS PATTERN

1. Subsets
    
2. Binary Strings
    
3. Pick / Not Pick DP
    
4. Target Sum
    
5. House Robber
    
6. Coin Change Include/Exclude
    
7. Friend Pairing
    
8. Tiling Problems
    

---

# TIME COMPLEXITY OF SUBSETS

At every level:

```text
2 choices
```

Height of tree:

```text
n
```

So total calls:

2^n

Time Complexity:

```text
O(2^n)
```

---

# 3. PERMUTATION PROBLEM (VARIABLE CHOICES)

Question:

Find all permutations of string.

Example:

```text
Input = "abc"

Output:
abc
acb
bac
bca
cab
cba
```

---

# CODE

```java
public static void printPerm(String str, String permutation){

    // Base Case
    if(str.length() == 0){
        System.out.println(permutation);
        return;
    }

    // Loop for all possible choices
    for(int i = 0; i < str.length(); i++){

        char currChar = str.charAt(i);

        // Remove chosen character
        String newStr = str.substring(0, i) + str.substring(i + 1);

        // Recursive call
        printPerm(newStr, permutation + currChar);
    }
}
```

---

# WHY LOOP IS USED HERE

In permutation problem:

At every step we ask:

```text
Which character should come next?
```

Suppose:

```text
str = "abc"
```

First character can be:

```text
a
b
c
```

These are NOT fixed 2 choices.

Choices depend on:

```java
str.length()
```

So number of choices changes dynamically.

Hence:

```java
for(...)
```

is required.

---

# RECURSION TREE

```text
                         ""
                /         |         \
               a          b          c
             /   \      /   \      /   \
            b     c    a     c    a     b
            |     |    |     |    |     |
           abc   acb  bac   bca  cab   cba
```

---

# IMPORTANT OBSERVATION

Permutation recursion follows:

```text
Choose one among all available options
```

So we need loop.

---

# TEMPLATE OF VARIABLE CHOICE BACKTRACKING

```java
void solve(){

    for(all possible choices){

        choose

        solve()

        unchoose
    }
}
```

---

# PROBLEMS USING THIS PATTERN

1. Permutations
    
2. N Queens
    
3. Sudoku Solver
    
4. Maze Paths
    
5. Word Search
    
6. Graph DFS Choices
    
7. Combination Sum
    
8. Palindrome Partitioning
    

---

# TIME COMPLEXITY OF PERMUTATIONS

For first position:

```text
n choices
```

Second position:

```text
n-1 choices
```

Third:

```text
n-2 choices
```

So total:

n!

Time Complexity:

```text
O(n!)
```

---

# 4. MAIN DIFFERENCE BETWEEN SUBSETS AND PERMUTATIONS

|Subsets|Permutations|
|---|---|
|Fixed choices|Variable choices|
|Include/Exclude|Choose any remaining|
|No loop needed|Loop required|
|2 branches always|Branches keep changing|
|Binary recursion|Backtracking recursion|

---

# 5. HOW TO IDENTIFY WHETHER LOOP IS NEEDED

Ask this question:

```text
At this recursion level,
do I already know all choices?
```

---

# CASE 1 -> YES

Example:

```text
Take
Not Take
```

Then:

```java
solve(choice1);
solve(choice2);
```

NO LOOP.

---

# CASE 2 -> NO

Example:

```text
Try all possible elements
```

Then:

```java
for(all choices)
```

LOOP REQUIRED.

---

# 6. VERY IMPORTANT INSIGHT

Same problem can sometimes be solved BOTH ways.

---

# SUBSETS USING LOOP STYLE

```java
public static void subsets(String str, int start, String curr){

    System.out.println(curr);

    for(int i = start; i < str.length(); i++){

        subsets(str, i + 1, curr + str.charAt(i));
    }
}
```

---

# WHY LOOP APPEARS HERE

Because now recursion means:

```text
Choose next character from remaining characters
```

Now choices become variable.

So loop appears.

---

# THEREFORE

Subsets can be solved using:

## METHOD 1

```text
Take / Not Take
```

No loop.

---

## METHOD 2

```text
Choose next character
```

Loop used.

---

# 7. REAL BACKTRACKING INTUITION

Backtracking means:

```text
Try a choice
Go deeper
Undo the choice
Try another choice
```

---

# GENERAL BACKTRACKING STRUCTURE

```java
for(all choices){

    choose

    recurse

    unchoose
}
```

---

# EXAMPLE OF BACKTRACKING

Permutation:

```java
for(int i = 0; i < str.length(); i++){

    char ch = str.charAt(i);

    // choose
    String newStr = removeCharacter(str, i);

    // recurse
    solve(newStr, ans + ch);

    // unchoose happens automatically because strings are immutable
}
```

---

# 8. FIXED VS VARIABLE CHOICES

|Situation|Type|
|---|---|
|Yes / No|Fixed|
|Left / Right|Fixed|
|Include / Exclude|Fixed|
|Try every element|Variable|
|Try every row|Variable|
|Try every column|Variable|
|Try every character|Variable|

---

# 9. EASY MEMORY TRICK

## FIXED CHOICES

```text
I already know all branches
```

Use:

```java
recursiveCall1();
recursiveCall2();
```

---

## VARIABLE CHOICES

```text
I must SEARCH for branches
```

Use:

```java
for(...)
```

---

# 10. FINAL GOLDEN SUMMARY

|Condition|Use|
|---|---|
|Fixed number of choices|Direct recursive calls|
|Dynamic number of choices|Loop|
|Take / Not Take|No loop|
|Try all possibilities|Loop|
|Subsets|Usually no loop|
|Permutations|Loop|
|Binary decisions|No loop|
|Backtracking search|Loop|

---

# FINAL MOST IMPORTANT LINE

```text
If recursion already knows the choices,
do direct recursive calls.

If recursion must discover or explore choices,
use loop.
```