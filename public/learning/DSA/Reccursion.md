# Recursion Visualization Notes

# 1. Basic Idea of Recursion

Recursion means:

```text
A function calling itself.
```

Every recursive function has:

1. Base Case
    
2. Recursive Calls
    

Example:

```java
void fun(int n){

    if(n==0){
        return;
    }

    fun(n-1);
}
```

---

# 2. Binary String Recursion

Generate all binary strings of length `n`.

```java
class Solution {

    public void generate(String str, int n) {

        // Base case
        if (n == 0) {
            System.out.println(str);
            return;
        }

        // Add 0
        generate(str + "0", n - 1);

        // Add 1
        generate(str + "1", n - 1);
    }

    public static void main(String[] args) {

        Solution s = new Solution();

        s.generate("", 3);
    }
}
```

Output:

```text
000
001
010
011
100
101
110
111
```

---

# 3. Meaning of n in This Recursion

Here:

```java
generate(str, n)
```

means:

```text
n = how many positions are still remaining to fill
```

Example:

```text
generate("",3)
```

means:

```text
3 positions are empty
```

After adding one character:

```text
generate("0",2)
```

means:

```text
2 positions are still empty
```

---

# 4. General Way to Visualize Recursion

The biggest mistake beginners make:

```text
Trying to understand all recursive calls together.
```

Instead use this method.

---

# 5. Universal Method to Understand Any Recursion

For every recursive call ask:

## Step 1 → What is current state?

Example:

```text
generate("01",2)
```

Current state:

```text
str = "01"
n = 2
```

Only focus on THIS function call.

---

## Step 2 → Is this base case?

Example:

```java
if(n==0)
```

If yes:

```text
Stop recursion
```

Otherwise:

```text
Create more recursive calls
```

---

## Step 3 → What children calls are created?

Example:

```java
generate(str+"0",n-1);
generate(str+"1",n-1);
```

creates:

```text
Two child calls
```

---

# 6. Recursion Tree

Every recursive call becomes a node.

Example:

```text
                         ("",3)
                        /      \
                  ("0",2)     ("1",2)
                  /    \       /    \
             ("00",1)("01",1)("10",1)("11",1)
               / \      / \      / \      / \
         ("000",0) ...
```

This is called:

```text
Recursion Tree
```

---

# 7. MOST IMPORTANT RULE

Always visualize recursion as a TREE first.

Because recursion internally behaves like a tree.

---

# 8. Stack Flow (Execution Order)

Even though recursion creates a tree:

```text
Java executes only ONE function at a time.
```

Execution follows:

```text
Depth First Search (DFS)
```

Meaning:

```text
Go completely deep first
then come back
```

---

# 9. Example of DFS Execution

For:

```java
generate("",3)
```

Execution order:

```text
("",3)
   |
   -> ("0",2)
          |
          -> ("00",1)
                 |
                 -> ("000",0) PRINT
                 <- return

                 -> ("001",0) PRINT
                 <- return

          <- return

          -> ("01",1)
```

---

# 10. Downward and Upward Movement

Recursion always has two phases.

## Downward Phase

Recursive calls are created.

```text
Stack grows
```

---

## Upward Phase

Functions finish and return.

```text
Stack shrinks
```

---

# 11. Golden Rule of Recursion

Whenever confused ask:

```text
1. What is current function state?
2. What new calls are created?
3. When does recursion stop?
4. After return where does control go?
```

---

# 12. Multiple Recursive Calls

Example:

```java
void fun(int n){

    if(n==0){
        return;
    }

    System.out.println(n);

    fun(n-1);

    fun(n-2);

    System.out.println(n);
}
```

---

# 13. Recursion Tree for fun(3)

```text
                    fun(3)
                   /      \
             fun(2)      fun(1)
              /   \       /   \
         fun(1) fun(0) fun(0) fun(-1)
          /  \
     fun(0) fun(-1)
```

This tree shows:

```text
Which recursive calls are generated
```

---

# 14. Important Understanding

There are TWO separate things.

## 1. Recursion Tree

Shows:

```text
Structure of recursive calls
```

---

## 2. Call Stack Flow

Shows:

```text
Actual execution order
```

---

# 15. Actual Execution Order

Java does NOT execute all branches simultaneously.

It executes:

```text
Left branch completely first
then comes back
then executes right branch
```

Execution flow:

```text
fun(3)
   |
   -> fun(2)
          |
          -> fun(1)
                 |
                 -> fun(0)
                 <- return

                 -> fun(-1)
                 <- return

          <- return

          -> fun(0)
          <- return

   <- return

   -> fun(1)
```

---

# 16. Why Beginners Get Confused

Because they mix:

```text
TREE STRUCTURE
```

with:

```text
EXECUTION ORDER
```

These are different concepts.

---

# 17. Final Mental Model

Think recursion like:

```text
A person giving smaller versions of themselves smaller tasks.
```

Each recursive function only knows:

```text
My current work
```

Not the entire recursion tree.

---

# 18. One-Line Summary

```text
Recursion Tree shows possibilities.
Call Stack shows execution order.
```

Both together make recursion easy to understand.