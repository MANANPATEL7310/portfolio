# Linked List Traversal Rule

### Core Idea

- `head` is already at **index 0**.
    
- Every `temp = temp.next` moves `temp` **one index forward**.
    

---

### General Formula

To reach **index X**:

```java
Node temp = head;

for(int i = 0; i < X; i++){
    temp = temp.next;
}
```

✅ After the loop, `temp` is exactly at **index X**.

---

### Memory Trick

|Number of Moves|Final Index|
|---|---|
|0|0|
|1|1|
|2|2|
|3|3|
|X|X|

**Rule:**

> **To reach index X from the head, move exactly X times.**

---

### Example

To reach the **second last node**:

```java
for(int i = 0; i < size - 2; i++){
    temp = temp.next;
}
```

Reason:

- Last node index = `size - 1`
    
- Second last node index = `size - 2`
    

So after the loop, `temp` points to the second last node.

---

### Common Mistake

❌ Wrong

```java
for(int i = 0; i <= X; i++)
```

This moves `temp` **X + 1** times and reaches **index X + 1**.

✅ Correct

```java
for(int i = 0; i < X; i++)
```

---

### One-Line Interview Rule

> **Starting from `head`, the number of `temp = temp.next` operations is always equal to the target index you want to reach.**


---


══════
            LINKED LIST - MASTER NOTES

━━━━━━━
1. WHAT IS A LINKED LIST?
━━━━━━━

A Linked List is a collection of nodes.

Each node contains:
1. Data
2. Address of next node

Node
+------+------+
| data | next |
+------+------+

Example:

Head
 ↓
10 → 20 → 30 → 40 → null

Head = first node
Tail = last node
Tail.next = null

Advantages
-----------
✔ Dynamic Size
✔ Easy insertion/deletion
✔ No shifting required

Disadvantages
--------------
✘ No random access
✘ Extra memory for pointer
✘ Traversal only from head


━━━━━━━
2. BASIC VARIABLES
━━━━━━━

Node head;
Node tail;
int size;

head -> first node
tail -> last node
size -> number of nodes

Empty List

head = null
tail = null
size = 0


━━━━━━━━━━━━━━━━━━━━
3. TRAVERSING
━━━━━━━━━━━━━━━━━━━━

Node temp = head;

while(temp != null){
    // work
    temp = temp.next;
}

Time : O(n)


━━━━━━━━━━━━━━━━━━━━
4. IMPORTANT TRAVERSAL TRICKS
━━━━━━━━━━━━━━━━━━━━

Reach nth node (0-index)

temp = head

for(int i=0;i<n;i++)
    temp=temp.next;

-----------------------------------

Reach node before nth node

Need index = n-1

for(int i=0;i<n-1;i++)
    temp=temp.next;

-----------------------------------

Reach size-2 node

for(int i=0;i<size-2;i++)
    temp=temp.next;

Example

0 1 2 3 4

Need index 3

Loop

i<3

Moves:
0→1
1→2
2→3

Done.

Rule:

Need kth node

Loop

i < k


━━━━━━━━━━━━━━━━━━━━
5. INSERTION
━━━━━━━━━━━━━━━━━━━━

Beginning

new.next=head;
head=new;

If size==0

head=tail=new;

----------------------------

End

tail.next=new;
tail=new;

If empty

head=tail=new;

----------------------------

Middle

prev.next=new;
new.next=curr;

Always save links before changing.


━━━━━━━━━━━━━━━━━━━━
6. DELETION
━━━━━━━━━━━━━━━━━━━━

Delete First

head=head.next;

If size==1

head=tail=null;

----------------------------

Delete Last

Reach size-2 node

temp.next=null;
tail=temp;

----------------------------

Delete Middle

prev.next=curr.next;

curr automatically removed.

No need

curr.next=null

(Java Garbage Collector)


━━━━━━━━━━━━━━━━━━━━
7. SEARCHING
━━━━━━━━━━━━━━━━━━━━

Linear Search

temp=head

while(temp!=null){

    if(temp.data==key)
        return true;

    temp=temp.next;
}

O(n)


━━━━━━━━━━━━━━━━━━━━
8. COUNT NODES
━━━━━━━━━━━━━━━━━━━━

count=0

while(temp!=null){
    count++;
    temp=temp.next;
}

O(n)


━━━━━━━━━━━━━━━━━━━━
9. FIND MIDDLE NODE
━━━━━━━━━━━━━━━━━━━━

Method 1

Count nodes

Middle = count/2

O(n)+O(n)

----------------------------

Method 2 (Best)

Slow Fast Pointer

slow=head;
fast=head;

while(fast!=null && fast.next!=null){

    slow=slow.next;
    fast=fast.next.next;
}

slow = middle

O(n)

Very Important


━━━━━━━━━━━━━━━━━━━━
10. FAST SLOW POINTER TRICKS
━━━━━━━━━━━━━━━━━━━━

Used in

✔ Middle Node
✔ Cycle Detection
✔ Palindrome
✔ Happy Number
✔ Remove Nth From End
✔ Find Loop Length
✔ Find Loop Start

Remember:

Slow = 1 step

Fast = 2 step


━━━━━━━━━━━━━━━━━━━━
11. REVERSE LINKED LIST
━━━━━━━━━━━━━━━━━━━━

Need

prev
curr
next

Algorithm

prev=null

curr=head

while(curr!=null){

    next=curr.next;

    curr.next=prev;

    prev=curr;

    curr=next;
}

head=prev

Important Order

Store next
↓

Reverse link
↓

Move prev
↓

Move curr

Never change order.


━━━━━━━━━━━━━━━━━━━━
12. WHY STORE NEXT FIRST?
━━━━━━━━━━━━━━━━━━━━

Example

10→20→30

Suppose

curr.next=prev

Now

10→null

You lost address of 20.

Therefore

Always

next=curr.next

before changing link.


━━━━━━━━━━━━━━━━━━━━
13. FIND NTH NODE FROM END
━━━━━━━━━━━━━━━━━━━━

Method 1

Count size

Go to size-n

O(n)

----------------------------

Method 2 (Best)

Two Pointer

Move fast n steps.

Then move both.

When fast reaches null

slow = answer

O(n)


━━━━━━━━━━━━━━━━━━━━
14. REMOVE NTH NODE FROM END
━━━━━━━━━━━━━━━━━━━━

Dummy Node Trick

dummy.next=head

slow=dummy

fast=dummy

Move fast n+1 steps

Move together

Delete

slow.next=slow.next.next

Done.


━━━━━━━━━━━━━━━━━━━━
15. PALINDROME LINKED LIST
━━━━━━━━━━━━━━━━━━━━

Algorithm

Find middle

↓

Reverse second half

↓

Compare both halves

↓

(Optional)

Restore list

Time O(n)

Space O(1)


━━━━━━━━━━━━━━━━━━━━
16. CYCLE DETECTION
━━━━━━━━━━━━━━━━━━━━

Floyd Algorithm

slow=head

fast=head

while(fast!=null && fast.next!=null){

    slow=slow.next;

    fast=fast.next.next;

    if(slow==fast)
        cycle
}

No meeting

No cycle

O(n)


━━━━━━━━━━━━━━━━━━━━
17. FIND START OF CYCLE
━━━━━━━━━━━━━━━━━━━━

After meeting

Move one pointer to head.

Keep other at meeting.

Move both one step.

Meeting point

= Start of cycle


━━━━━━━━━━━━━━━━━━━━
18. MERGE TWO SORTED LISTS
━━━━━━━━━━━━━━━━━━━━

Always use Dummy Node.

dummy

tail=dummy

Compare

l1.data

l2.data

Attach smaller

Move pointer

Finally

tail.next=remaining


━━━━━━━━━━━━━━━━━━━━
19. DUMMY NODE TRICK
━━━━━━━━━━━━━━━━━━━━

Used in

✔ Merge LL
✔ Remove Node
✔ Partition
✔ Swap Pairs
✔ Reverse K Group

Advantages

No special case for head.


━━━━━━━━━━━━━━━━━━━━
20. COMMON INTERVIEW POINTERS
━━━━━━━━━━━━━━━━━━━━

Current node

curr

Previous node

prev

Next node

next

Traversal

temp

Middle

slow

Fast

fast

Dummy

dummy


━━━━━━━━━━━━━━━━━━━━
21. IMPORTANT LOOP CONDITIONS
━━━━━━━━━━━━━━━━━━━━

Traverse

while(temp!=null)

-----------------------

Reverse

while(curr!=null)

-----------------------

Fast Slow

while(fast!=null && fast.next!=null)

Never forget

fast.next


━━━━━━━━━━━━━━━━━━━━
22. EDGE CASES
━━━━━━━━━━━━━━━━━━━━

Always check

✔ Empty List

✔ One Node

✔ Two Nodes

✔ Delete Head

✔ Delete Tail

✔ Insert Beginning

✔ Insert End

✔ Duplicate Values

✔ Cycle

✔ Null Pointer


━━━━━━━━━━━━━━━━━━━━
23. COMMON MISTAKES
━━━━━━━━━━━━━━━━━━━━

❌ Forgetting temp=temp.next

Infinite loop

-----------------------

❌ Losing next pointer while reversing

Store next first

-----------------------

❌ Forgetting tail update

Wrong tail

-----------------------

❌ Forgetting size update

Wrong size

-----------------------

❌ Accessing head.data before checking head==null

NullPointerException

-----------------------

❌ Wrong loop condition

fast.next.next

without checking

fast.next!=null


━━━━━━━━━━━━━━━━━━━━
24. TIME COMPLEXITIES
━━━━━━━━━━━━━━━━━━━━

Traverse          O(n)

Search            O(n)

Insert Front      O(1)

Insert End        O(1)

Delete Front      O(1)

Delete End        O(n)

Reverse           O(n)

Find Middle       O(n)

Cycle Detect      O(n)

Palindrome        O(n)


━━━━━━━━━━━━━━━━━━━━
25. MASTER PATTERNS
━━━━━━━━━━━━━━━━━━━━

Pattern 1

Simple Traversal

temp=head

━━━━━━━━━━━━━━━━━━

Pattern 2

Previous + Current

prev
curr

━━━━━━━━━━━━━━━━━━

Pattern 3

Previous Current Next

Reverse

━━━━━━━━━━━━━━━━━━

Pattern 4

Slow Fast

Middle
Cycle
Palindrome

━━━━━━━━━━━━━━━━━━

Pattern 5

Dummy Node

Deletion
Merge

━━━━━━━━━━━━━━━━━━

Pattern 6

Two Pointer Gap

Nth From End

━━━━━━━━━━━━━━━━━━

Pattern 7

Recursion

Reverse
Merge
Palindrome


━━━━━━━━━━━━━━━━━━━━
26. GOLDEN RULES
━━━━━━━━━━━━━━━━━━━━

27. Never lose next pointer.

28. Update links before deleting.

29. Handle empty list separately.

30. Handle single node separately.

31. If head changes, update head.

32. If last node changes, update tail.

33. If nodes increase/decrease, update size.

34. Always draw the linked list on paper.

35. Every LL problem is mostly one of these patterns:
   Traversal
   Reverse
   Fast-Slow
   Dummy
   Two Pointer
   Recursion

36. Master these 5 templates and you can solve around 90% of Linked List questions.
═══════════════════

## 🔥 After mastering these notes, solve these problems in order:

1. Reverse Linked List
2. Middle of Linked List
3. Linked List Cycle
4. Palindrome Linked List
5. Remove Nth Node From End
6. Merge Two Sorted Lists
7. Intersection of Two Linked Lists
8. Add Two Numbers
9. Odd Even Linked List
10. Swap Nodes in Pairs
11. Reverse Nodes in K Groups
12. Rotate Linked List
13. Sort Linked List
14. Copy List with Random Pointer
15. LRU Cache (uses Doubly Linked List + HashMap)