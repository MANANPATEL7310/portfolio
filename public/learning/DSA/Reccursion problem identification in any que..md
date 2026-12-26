# Complete Notes: How to Think in Recursive Problems (Trees, Linked Lists, Graphs, Backtracking & General Recursion)

## The Biggest Mistake Beginners Make

Most beginners try to understand **how the entire recursion works**.

❌ Wrong Thinking:

> "How will all recursive calls execute?"

✅ Correct Thinking:

> "What is the responsibility of ONE recursive function call?"

A recursive function should be treated like a **black box**.  
You only need to know:

- What input it receives.
    
- What output it returns (if any).
    
- What work it is responsible for.
    

Never try to execute the whole recursion tree in your head.

---

# The Universal 7-Step Recursive Thinking Process

Every recursive problem can be solved by answering these seven questions.

```
1. What does ONE recursive function represent?

↓

2. When should recursion stop?
(Base Case)

↓

3. What work belongs to the current node/index/state?

↓

4. What smaller problems should recursion solve?

↓

5. What should I do after recursion returns?
(Backtracking / Combining Results)

↓

6. Should I return a value or use a global variable?

↓

7. If I modified shared data, should I undo it?
```

If you answer these questions in order, almost every recursive problem becomes much easier.

===============================================================================

# STEP 1 : Define the Responsibility of ONE Recursive Function

This is the MOST IMPORTANT step.

Before writing any code, define exactly what one recursive call does.

Never think about the entire tree.

Think only about ONE function call.

Example:

```
dfs(node)
```

Ask yourself:

"If someone gives me one node, what is MY responsibility?"

NOT

"How will the whole tree be traversed?"

---

Examples

### Height of Tree

```
dfs(node)

Returns:
Height of the subtree rooted at this node.
```

---

### Count Nodes

```
dfs(node)

Returns:
Number of nodes inside this subtree.
```

---

### Sum of Nodes

```
dfs(node)

Returns:
Sum of all nodes inside this subtree.
```

---

### Maximum Value

```
dfs(node)

Returns:
Maximum value present in this subtree.
```

---

### Invert Tree

```
dfs(node)

Responsibility:
Invert this subtree.
```

---

### Lowest Common Ancestor

```
dfs(node)

Returns:
Whether p or q exists in this subtree
(or directly returns the LCA depending on implementation).
```

---

Every recursive function has ONE clearly defined responsibility.

===============================================================================

# STEP 2 : Find the Base Case

Ask:

"When should recursion stop?"

The answer is usually:

"There is nothing left to process."

Common Base Cases

Tree

```
if(node == null)
```

---

Linked List

```
if(head == null)
```

---

Array

```
if(index == n)
```

---

String

```
if(index == s.length())
```

---

Graph

```
if(node already visited)
```

---

Backtracking

```
if(current state is complete)
```

Examples:

Generate Parentheses

```
if(current.length()==2*n)
```

---

N Queens

```
if(row==n)
```

---

Permutations

```
if(index==nums.length)
```

---

Subsets

```
if(index==nums.length)
```

---

The base case simply means:

"There is nothing more for me to solve."

===============================================================================

# STEP 3 : What Work Belongs to the Current Function?

Now ask:

"What should I do before calling recursion?"

Examples

Visit node

```
ans.add(node.val);
```

---

Update answer

```
max=Math.max(max,node.val);
```

---

Update path

```
path.add(node.val);
```

---

Swap children

```
TreeNode temp=node.left;
node.left=node.right;
node.right=temp;
```

---

Mark node visited

```
visited[node]=true;
```

---

Update running sum

```
sum+=node.val;
```

---

Everything that belongs to the CURRENT node happens BEFORE recursion.

===============================================================================

# STEP 4 : What Should Recursion Solve?

Now ask:

"What information do I need from smaller subproblems?"

Examples

Maximum Depth

Need

```
left depth
right depth
```

So

```
left=dfs(node.left);
right=dfs(node.right);
```

---

Count Nodes

Need

```
left subtree count
right subtree count
```

---

Balanced Tree

Need

```
left height
right height
```

---

Diameter

Need

```
left height
right height
```

---

Maximum Path Sum

Need

```
maximum contribution
from left

maximum contribution
from right
```

---

LCA

Need

```
Does left subtree contain target?

Does right subtree contain target?
```

---

Never solve everything yourself.

Ask recursion to solve the smaller problems.

===============================================================================

# STEP 5 : What Should I Do After Recursion Returns?

This is called the Backtracking Phase.

After recursion finishes,

ask:

"Now that my children solved their parts, what should I do?"

Examples

Height

```
return Math.max(left,right)+1;
```

---

Count Nodes

```
return left+right+1;
```

---

Sum

```
return left+right+node.val;
```

---

Maximum

```
return Math.max(node.val,
Math.max(left,right));
```

---

Diameter

```
diameter=Math.max(diameter,left+right);
```

---

Balanced Tree

```
return Math.max(left,right)+1;
```

---

Everything after recursive calls is called Backtracking.

===============================================================================

# Understanding Backtracking

Many students think backtracking is a separate topic.

It is NOT.

Backtracking simply means:

"Undo whatever you changed before recursion."

Pattern

```
Choose

↓

Recursive Call

↓

Undo Choice
```

---

Example

Current Path

Initially

```
[]
```

Visit 1

```
[1]
```

Visit 2

```
[1,2]
```

Visit 3

```
[1,2,3]
```

Store answer

Now recursion returns.

Before going to another branch,

remove 3

```
[1,2]
```

Then remove 2

```
[1]
```

This is Backtracking.

===============================================================================

# When is Backtracking Required?

Ask:

"Did I modify shared data?"

If YES

Undo it.

Shared Data Examples

```
ArrayList

HashSet

HashMap

Stack

Queue

visited[]

StringBuilder

StringBuffer

boolean[]

currentPath

currentSum

currentString

currentSubset
```

Pattern

```
Choose

↓

Recursive Call

↓

Unchoose
```

Example

```
path.add(node.val);

dfs(node.left);

path.remove(path.size()-1);
```

===============================================================================

# Return Value vs Global Variable

There are TWO major recursive patterns.

===============================================================================

PATTERN 1 : Return Values

Use when every subtree computes some information.

Examples

```
Height

Depth

Count Nodes

Maximum

Minimum

Sum

Balanced Tree

BST Validation

Path Sum

Tree Equality
```

Thinking

```
Each child returns
some information
to its parent.
```

Pattern

```
left=dfs(left);

right=dfs(right);

return combine(left,right);
```

===============================================================================

PATTERN 2 : Global Variable

Use when every node contributes to one final answer.

Examples

```
Diameter

Maximum Path Sum

Good Nodes

Longest Zigzag

Maximum Ancestor Difference

Maximum Difference

Tree Tilt

Longest Consecutive Path
```

Thinking

```
Every node updates
the final answer.
```

Pattern

```
dfs(node)

Update answer

dfs(left)

dfs(right)
```

or

```
left=dfs(left);

right=dfs(right);

answer=Math.max(answer,...);

return something;
```

===============================================================================

# General Recursive Template (Return Value)

```
Function(current)

Base Case

Do current work

left = recursion(...)

right = recursion(...)

Combine results

Return answer
```

===============================================================================

# General Recursive Template (Backtracking)

```
Function(state)

Base Case

Choose

Recursive Call

Undo Choice
```

===============================================================================

# Common Base Cases

Tree

```
if(node==null)
```

---

Linked List

```
if(head==null)
```

---

Array

```
if(index==n)
```

---

String

```
if(index==s.length())
```

---

Graph

```
if(visited[node])
```

---

Backtracking

```
if(solution completed)
```

===============================================================================

# Preorder, Inorder and Postorder Thinking

PREORDER

Current work happens BEFORE recursion.

```
Current

↓

Left

↓

Right
```

Used For

```
Copy Tree

Serialize

Root to Leaf

Good Nodes

Path Problems
```

---

INORDER

Current work happens BETWEEN recursion.

```
Left

↓

Current

↓

Right
```

Used For

```
BST Problems

Sorted Traversal

Validation

Kth Smallest
```

---

POSTORDER

Current work happens AFTER recursion.

```
Left

↓

Right

↓

Current
```

Used For

```
Height

Diameter

Balanced Tree

Delete Tree

Maximum Path Sum

Subtree Information
```

Rule

If the parent needs information from its children first,  
use POSTORDER.

===============================================================================

# Master Question Checklist

Before writing ANY recursive solution, answer these questions.

```
1.
What is the responsibility of one recursive function?

2.
What should be the base case?

3.
What work belongs to the current node/state?

4.
What smaller problems should recursion solve?

5.
What should I do after recursion returns?

6.
Should I return a value or use a global variable?

7.
Did I modify shared data?

8.
If yes,
should I undo it?

9.
Should current work happen
before,
between,
or after recursion?

10.
Can I describe my recursive function in ONE sentence?
```

If you cannot answer Question 10, you probably do not yet understand the recursion.

===============================================================================

# The Golden Rule of Recursion

Never think about the entire recursion tree.

Only think:

```
What is MY responsibility?

↓

What should recursion do for me?

↓

How do I combine those answers?
```

Once you master this mindset, recursion in Trees, Linked Lists, Graphs, Dynamic Programming, DFS, and Backtracking all become much easier because they all follow the same thought process.