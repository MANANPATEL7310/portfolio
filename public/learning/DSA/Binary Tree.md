# 📚 Recursion Handbook: Two Most Important Patterns (Must Know for Trees & DFS)

These are the **two fundamental recursion patterns** used in almost every Tree, Graph, and DFS problem.

---

# Pattern 1: Shared State (Global Variable / Accumulator)

## Idea

All recursive calls work together on the **same variable**.

Instead of returning an answer, each function updates the shared variable.

Think of it like this:
```
               dfs(root)
              /         \
        dfs(left)    dfs(right)

             |
             |
      Everyone writes into
      the SAME variable
```

```
int count = 0;

void dfs(TreeNode root){
    if(root == null)
        return;

    count++;

    dfs(root.left);
    dfs(root.right);
}
```
```
        1
       / \
      2   3
      
```

```
count = 0

Visit 1
count = 1

Visit 2
count = 2

Visit 3
count = 3
```

Final Answer:
```
count = 3
```

General Template
```
globalVariable

void dfs(Node node){

    // Base Case
    if(node == null)
        return;

    // Process Current Node

    // Update Global Variable

    dfs(node.left);

    dfs(node.right);
}
```

## When to Use

Whenever recursion is **traversing** the tree and updating some shared result.

Examples

✔ Count good nodes

✔ Count leaf nodes

✔ Maximum depth (using global max)

✔ Sum of all nodes

✔ Collect inorder traversal

✔ Collect preorder traversal

✔ Store all paths

✔ Serialize tree

✔ DFS visited count

---
## Advantages

✔ Easy to write

✔ Simple

✔ Useful when only traversal matters

---

## Disadvantages

❌ Uses global state

❌ Harder to debug

❌ Cannot safely call function multiple times

❌ Less reusable

---
# Pattern 2: Return Answer from Recursion (Divide & Combine)

## Idea

Every recursive call solves **its own subtree** and returns the answer to its parent.

The parent combines the answers.

Think of it like this:
```
              Parent

          /             \
returns answer      returns answer

         Parent combines
```

Example
```
int countNodes(TreeNode root){

    if(root == null)
        return 0;

    int left = countNodes(root.left);

    int right = countNodes(root.right);

    return left + right + 1;
}
```

Execution

```
        1    
       / \    
      2   3
            
```

Step 1

```
count(2)

left = 0
right = 0
return 1
```

Step 2

```
count(3)

left = 0
right = 0
return 1
```

Step 3

```
count(1)

left = 1
right = 1
return 3
```

General Template

```
ReturnType dfs(Node node){

    if(node == null)
        return BaseAnswer;

    ReturnType left = dfs(node.left);

    ReturnType right = dfs(node.right);

    // Combine both answers

    return combine(left, right, node);
}
```

## When to Use

Whenever the answer for the current node depends on the answers of its children.

Examples

✔ Height of Tree

✔ Count Nodes

✔ Sum of Nodes

✔ Diameter

✔ Balanced Tree

✔ Maximum Path Sum

✔ Lowest Common Ancestor

✔ Good Nodes (without global variable)

✔ Subtree Sum

✔ Path Sum

✔ BST Validation

---

## Advantages

✔ No global variable

✔ Cleaner code

✔ Easier to debug

✔ Reusable

✔ Functional programming style

✔ Preferred in interviews

---

## Disadvantages

Sometimes slightly harder to think about initially.

---

# 📚 Recursion Handbook — The 3 Fundamental Recursion Patterns (Complete Notes)

These three recursion patterns solve **almost every Tree, Graph, DFS, and Backtracking problem**.

If you master these three, you'll be able to recognize the correct recursion approach for nearly every interview question.

---

# Overview

|Pattern|Information Flow|Best For|
|---|---|---|
|**1. Shared State (Global Variable)**|Everyone updates the same variable|Traversal, counting, collecting answers|
|**2. Bottom-Up (Return Values)**|Child → Parent|Height, Diameter, DP on Trees|
|**3. Top-Down (Pass Parameters)**|Parent → Child|Path Sum, Current Max, Root-to-Leaf Problems|

---

# Pattern 1 : Shared State (Global Variable / Accumulator)

---

# Core Idea

All recursive calls work together on **one common variable**.

Instead of returning anything, every recursive call updates the same variable.

Think of recursion as workers writing into the same notebook.

```
                 dfs(root)

                /        \

         dfs(left)    dfs(right)

              \          /

          Both update SAME variable
```

---

# Example 1 : Count Nodes

```
int count = 0;

void dfs(TreeNode root){

    if(root == null)
        return;

    count++;

    dfs(root.left);

    dfs(root.right);
}
```

Tree

```
        1
       / \
      2   3
```

Execution

```
count = 0

Visit 1

count = 1

↓

Visit 2

count = 2

↓

Return

↓

Visit 3

count = 3
```

Final Answer

```
count = 3
```

---

# Example 2 : Sum of Nodes

```
int sum = 0;

void dfs(TreeNode root){

    if(root == null)
        return;

    sum += root.val;

    dfs(root.left);

    dfs(root.right);
}
```

Tree

```
       5
      / \
     3   2
```

Execution

```
sum = 0

Visit 5

sum = 5

↓

Visit 3

sum = 8

↓

Visit 2

sum = 10
```

---

# General Template

```
GlobalVariable;

void dfs(Node node){

    if(node == null)
        return;

    // Process Current Node

    Update Global Variable;

    dfs(node.left);

    dfs(node.right);
}
```

---

# Information Flow

```
            Shared Variable

                ↑

      Every recursive call

updates the SAME variable
```

---

# Visualization

```
dfs(1)

count = 1

      /      \

dfs(2)      dfs(3)

count=2     count=3
```

Notice

Both recursive calls modify

```
count
```

There is only **one copy**.

---

# Advantages

✔ Very easy to understand

✔ Easy to code

✔ Great for traversal

✔ Less return statements

---

# Disadvantages

❌ Uses global variables

❌ Hard to debug

❌ Cannot call function twice safely

❌ Less reusable

---

# When to Use

Whenever recursion is simply visiting nodes and updating one shared answer.

Examples

✔ Count Nodes

✔ Count Leaves

✔ Count Good Nodes

✔ Sum of Nodes

✔ Maximum Depth (using global maximum)

✔ Inorder Traversal

✔ Preorder Traversal

✔ Postorder Traversal

✔ Store Root-to-Leaf Paths

✔ Serialize Tree

✔ DFS Visited Count

---

# Mental Model

Think

> "I don't need my children to return anything."

I only want to visit every node.

---

---

# Pattern 2 : Bottom-Up (Return Values)

---

# Core Idea

Every recursive call solves **its own subtree**.

Then returns the answer to its parent.

Parent combines answers from children.

```
           Parent

          /      \

Child returns    Child returns

       ↓              ↓

Parent combines them
```

---

# Example 1 : Count Nodes

```
int count(TreeNode root){

    if(root == null)
        return 0;

    int left = count(root.left);

    int right = count(root.right);

    return left + right + 1;
}
```

Tree

```
        1
       / \
      2   3
```

Execution

```
count(2)

left = 0

right = 0

return 1
```

```
count(3)

return 1
```

Now

```
count(1)

left = 1

right = 1

return 3
```

---

# Example 2 : Height of Tree

```
int height(TreeNode root){

    if(root == null)
        return 0;

    int left = height(root.left);

    int right = height(root.right);

    return Math.max(left,right)+1;
}
```

Tree

```
      1
     /
    2
   /
  3
```

Execution

```
height(3)

return 1

↓

height(2)

return 2

↓

height(1)

return 3
```

Notice

Children return information.

Parent computes answer.

---

# General Template

```
ReturnType dfs(Node node){

    if(node == null)
        return BaseAnswer;

    ReturnType left = dfs(node.left);

    ReturnType right = dfs(node.right);

    return combine(left,right,node);
}
```

---

# Information Flow

```
Children

      ↑

Parent

      ↑

Grandparent
```

Information always travels

```
Bottom

↓

Up
```

---

# Visualization

```
        1

       / \

      2   3
```

```
2 returns 1

3 returns 1

↓

Parent

1 + 1 + itself

↓

returns 3
```

---

# Advantages

✔ No global variables

✔ Cleaner code

✔ Reusable

✔ Functional style

✔ Interview preferred

✔ Easier debugging

---

# Disadvantages

❌ Initially harder to understand

❌ Requires defining return meaning carefully

---

# When to Use

Whenever parent depends on children's answers.

Examples

✔ Height

✔ Count Nodes

✔ Diameter

✔ Balanced Tree

✔ Maximum Path Sum

✔ BST Validation

✔ Lowest Common Ancestor

✔ Maximum Depth

✔ Subtree Sum

✔ Largest BST

✔ Tree DP

---

# Mental Model

Think

> "Children solve their problems first."

Then

Parent combines.

---

---

# Pattern 3 : Top-Down (Passing Parameters)

---

# Core Idea

Instead of using a global variable,

we carry information from parent to child.

Every recursive call receives its own copy.

```
Parent

↓

Pass information

↓

Children

↓

Pass more information

↓

Grandchildren
```

---

# Example 1 : Path Sum

```
void dfs(TreeNode root,int sum){

    if(root == null)
        return;

    sum += root.val;

    if(root.left==null && root.right==null){

        if(sum==target)
            answer++;

        return;
    }

    dfs(root.left,sum);

    dfs(root.right,sum);
}
```

---

Tree

```
        1
       / \
      2   3
```

Execution

```
dfs(1,0)

↓

sum = 1
```

Left

```
dfs(2,1)

↓

sum = 3
```

Returns.

Now Right

```
dfs(3,1)

↓

sum = 4
```

Notice

Left branch

```
sum = 3
```

does NOT affect

Right branch

```
sum = 4
```

because Java passes

```
int
```

by value.

---

# Example 2 : Good Nodes

```
void dfs(TreeNode node,int max){

    if(node==null)
        return;

    if(node.val>=max)
        count++;

    max=Math.max(max,node.val);

    dfs(node.left,max);

    dfs(node.right,max);
}
```

---

# Example 3 : Root-to-Leaf Number

```
void dfs(TreeNode node,int num){

    if(node==null)
        return;

    num = num*10 + node.val;

    if(node.left==null && node.right==null){

        answer += num;

        return;
    }

    dfs(node.left,num);

    dfs(node.right,num);
}
```

---

# General Template

```
void dfs(Node node,State state){

    if(node==null)
        return;

    Update State;

    dfs(node.left,state);

    dfs(node.right,state);
}
```

---

# Information Flow

```
Parent

↓

Children

↓

Grandchildren
```

Information always moves

```
Top

↓

Down
```

---

# Visualization

```
          10

         /  \

       15   12
```

Parent has

```
currentSum = 10
```

Left child receives

```
25
```

Right child receives

```
22
```

Each child gets its own copy.

---

# Advantages

✔ No global variable

✔ Very intuitive for path problems

✔ Easy to maintain state

✔ Cleaner recursion

---

# Disadvantages

❌ Sometimes requires many parameters

❌ State becomes complex for advanced problems

---

# When to Use

Whenever children need information from parent.

Examples

✔ Path Sum

✔ Good Nodes

✔ Binary Tree Paths

✔ Root-to-Leaf Numbers

✔ Maximum Ancestor Difference

✔ Current Depth

✔ Current Path

✔ Prefix Sum on Tree

✔ Root-to-Leaf Problems

---

# Mental Model

Think

> "Parent already knows something."

Pass it to children.

---

# Bottom-Up vs Top-Down

|Bottom-Up|Top-Down|
|---|---|
|Child computes answer|Parent provides information|
|Return value is important|Function parameters are important|
|Child → Parent|Parent → Child|
|Combine children's answers|Update state before recursive calls|
|Used in DP on Trees|Used in Path Problems|

---

# Global vs Top-Down

Many beginners confuse these two.

Global Variable

```
int sum = 0;

dfs(node);
```

There is only

```
ONE

sum
```

shared by all recursive calls.

---

Top-Down

```
dfs(node,sum);
```

Every recursive call has

its own

```
sum
```

copy.

Example

```
dfs(1,0)

↓

dfs(2,1)

↓

sum = 3
```

Another branch

```
dfs(3,1)

↓

sum = 4
```

Both sums are independent.

---

# How to Decide Which Pattern to Use

### Question 1

Do I only need to visit every node?

✅ Use **Global Variable**

---

### Question 2

Does the current node depend on answers from its children?

✅ Use **Bottom-Up**

---

### Question 3

Do children need information from their parent?

✅ Use **Top-Down**

---

# Quick Recognition Table

|If you hear...|Pattern|
|---|---|
|Count every node|Global Variable|
|Collect traversal|Global Variable|
|Height of subtree|Bottom-Up|
|Diameter|Bottom-Up|
|Balanced Tree|Bottom-Up|
|LCA|Bottom-Up|
|Maximum Path Sum|Bottom-Up|
|Root-to-Leaf Sum|Top-Down|
|Binary Tree Paths|Top-Down|
|Good Nodes|Top-Down (or Global)|
|Current Depth|Top-Down|
|Current Maximum|Top-Down|

---

# Final Interview Cheat Sheet

```
GLOBAL VARIABLE
---------------
Information:
Everyone → Same Variable

Flow:
All Calls → Global Variable

Best For:
Traversal
Counting
Collecting


BOTTOM-UP
----------
Information:
Children → Parent

Flow:
Return Values

Best For:
Height
Diameter
Balanced Tree
LCA
DP on Trees


TOP-DOWN
---------
Information:
Parent → Children

Flow:
Function Parameters

Best For:
Path Sum
Current Depth
Current Maximum
Root-to-Leaf Problems
```

## Golden Rule (Remember Forever)

Whenever you see a recursive problem, ask yourself these three questions **in order**:

1. **Do I only need to traverse every node and accumulate one overall answer?** → **Use a Global Variable (Shared State).**
2. **Does the current node's answer depend on answers computed by its children?** → **Use Bottom-Up (Return Values).**
3. **Do the children need information that is already known by the parent?** → **Use Top-Down (Pass Parameters).**

---

# 📚 Recursive Return Patterns Handbook

There are **6 major recursion return patterns** that cover almost all Tree and DFS interview problems.

|Pattern|Function Returns|Purpose|Examples|
|---|---|---|---|
|**1**|`void`|Traverse only|Traversals, counting with globals|
|**2**|Value|Compute subtree answer|Height, Diameter, Count Nodes|
|**3**|Answer Object|Stop when answer is found|LCA, Search BST, kth Smallest|
|**4**|`boolean`|Yes/No and early exit|Path Exists, Word Search|
|**5**|Parameter Passing|Carry state downward|Path Sum, Good Nodes|
|**6**|Composite Object|Return multiple values|Balanced Tree, Diameter, Largest BST|

---

# Pattern 1 : Void Traversal (Global Variable)

## Return Type

```
void
```

## Flow

```
Parent

↓

Children

↓

Visit everything
```

Nothing is returned.

Example

```
int sum = 0;

void dfs(TreeNode root){

    if(root==null)
        return;

    sum += root.val;

    dfs(root.left);

    dfs(root.right);
}
```

Used when

- Inorder
- Preorder
- Postorder
- Count Nodes
- Collect Answers

---

# Pattern 2 : Return Computed Value

Children compute.

Parent combines.

```
left answer

↓

Parent

↓

right answer
```

Example

```
int height(TreeNode root){

    if(root==null)
        return 0;

    int left = height(root.left);

    int right = height(root.right);

    return Math.max(left,right)+1;
}
```

Used when

- Height
- Count Nodes
- Sum
- Diameter
- Maximum Path Sum

---

# Pattern 3 : Return the Answer (Early Exit)

This is the pattern you're asking about.

Children either return

```
null
```

or

```
FOUND
```

Parent simply forwards it.

Example

```
TreeNode search(TreeNode root,int target){

    if(root==null)
        return null;

    if(root.val==target)
        return root;

    TreeNode left = search(root.left,target);

    if(left!=null)
        return left;

    return search(root.right,target);
}
```

Notice

```
if(left!=null)
    return left;
```

means

> My child already solved it.

No need to continue.

---

Another example

```
Integer dfs(...){

    Integer left = dfs(...);

    if(left!=null)
        return left;

    if(answerFound)
        return value;

    return dfs(right);
}
```

Used when

- Search BST
- kth Smallest (without globals)
- LCA
- Find Node
- Find Path

---

Mental Model

```
Did my child already solve it?

↓

YES

↓

Return immediately.
```

---

# Pattern 4 : Return Boolean

Sometimes

you don't need the answer.

Only

```
YES

or

NO
```

Example

```
boolean search(TreeNode root,int target){

    if(root==null)
        return false;

    if(root.val==target)
        return true;

    return search(root.left,target)
            || search(root.right,target);
}
```

Notice

```
||
```

already performs early stopping.

If left returns true,

right never executes.

Used when

- Path Exists
- Word Search
- Graph DFS
- Cycle Detection
- Sudoku

---

Mental Model

```
Did anyone find it?

↓

Yes

↓

Stop.
```

---

# Pattern 5 : Pass State Downward

Nothing comes back.

Information travels

```
Parent

↓

Child

↓

Grandchild
```

Example

```
void dfs(TreeNode root,int sum){

    if(root==null)
        return;

    sum += root.val;

    dfs(root.left,sum);

    dfs(root.right,sum);
}
```

State examples

- Current Sum
- Current Max
- Current Depth
- Current Path

Used when

- Path Sum
- Good Nodes
- Binary Tree Paths
- Root to Leaf Numbers

---

# Pattern 6 : Return Multiple Values

Sometimes

one value isn't enough.

Return an object.

Example

```
class Info{

    int height;

    boolean balanced;
}
```

Now

```
Info dfs(TreeNode root)
```

returns

```
height

+

balanced
```

Example

```
class Result{

    int diameter;

    int height;
}
```

Used when

- Diameter
- Balanced Tree
- Largest BST
- Tree DP

---

# The Four "Early Return" Styles

These confuse almost everyone because they all stop recursion, but they do it in different ways.

---

## Style 1

### Return stored variable

```
if(res!=-1)
    return;
```

This uses

```
Global Variable
```

Very common.

---

## Style 2

### Return object upward

```
TreeNode left = dfs(root.left);

if(left!=null)
    return left;
```

Information flows upward.

No globals.

---

## Style 3

### Return boolean

```
if(dfs(left))
    return true;

return dfs(right);
```

No object.

Only

```
Found

or

Not Found
```

---

## Style 4

### Direct recursive call inside if

This is the one you mentioned.

Example

```
if(search(root.left,target))
    return true;
```

instead of

```
boolean left = search(root.left,target);

if(left)
    return true;
```

These are **exactly equivalent**.

The first is simply shorter.

---

Example

```
if(dfs(root.left))
    return true;

if(dfs(root.right))
    return true;

return false;
```

is the same as

```
boolean left = dfs(root.left);

if(left)
    return true;

boolean right = dfs(root.right);

return right;
```

Both are correct.

---

# Direct Return Patterns

These are extremely common.

---

## Pattern A

```
return dfs(root.left);
```

Meaning

> I have nothing to do.

Just return whatever my child returns.

---

## Pattern B

```
if(dfs(root.left))
    return true;

return dfs(root.right);
```

Meaning

> Stop if left succeeded.

Otherwise

try right.

---

## Pattern C

```
return dfs(left) || dfs(right);
```

Meaning

Return true

if either subtree succeeds.

---

## Pattern D

```
return dfs(left) && dfs(right);
```

Meaning

Both subtrees must succeed.

Common in validation.

---

## Pattern E

```
TreeNode left = dfs(root.left);

if(left!=null)
    return left;
```

Meaning

Child found answer.

Return immediately.

---

## Pattern F

```
int left = dfs(root.left);

int right = dfs(root.right);

return Math.max(left,right)+1;
```

Meaning

Children compute.

Parent combines.

---

# How to Recognize the Correct Pattern

Ask these questions in order:

### Question 1

Do I only need to visit every node?

→ **Pattern 1 (void + global)**

---

### Question 2

Does the parent need information from its children?

→ **Pattern 2 (return value)**

---

### Question 3

Can one child completely determine the answer so I can stop immediately?

→ **Pattern 3 (return object / answer)**

---

### Question 4

Is the answer simply Yes or No?

→ **Pattern 4 (boolean)**

---

### Question 5

Does the child need information from the parent?

→ **Pattern 5 (pass parameters)**

---

### Question 6

Do I need to return multiple things together?

→ **Pattern 6 (object/class)**

---

# The Master Cheat Sheet

```
1. void dfs()
-------------------------
Purpose:
Traverse only

Returns:
Nothing

Examples:
Traversal
Counting
Collecting


2. int dfs()
-------------------------
Purpose:
Compute subtree answer

Returns:
Height
Sum
Count

Examples:
Height
Diameter
DP


3. TreeNode dfs()
-------------------------
Purpose:
Return actual answer

Returns:
Node
Object

Examples:
LCA
Search
kth Smallest


4. boolean dfs()
-------------------------
Purpose:
Yes / No

Returns:
true / false

Examples:
Path Exists
Word Search
Validation


5. void dfs(state)
-------------------------
Purpose:
Carry state downward

Returns:
Nothing

Examples:
Path Sum
Good Nodes
Current Depth


6. Info dfs()
-------------------------
Purpose:
Return multiple values

Returns:
Class / Pair / Record

Examples:
Balanced Tree
Largest BST
Diameter
```

---

## The key insight that separates advanced recursion from beginner recursion is this:

**Don't start by asking "How should I recurse?"**

Instead, ask:

> **"What should this recursive function return?"**

Once you answer that, the recursion pattern almost always becomes obvious:

- Return **nothing** → traversal.
- Return **a computed value** → bottom-up computation.
- Return **the found answer** → early exit.
- Return **true/false** → existence checking.
- Return **multiple values** → composite object.
- Return **nothing but carry state in parameters** → top-down recursion.