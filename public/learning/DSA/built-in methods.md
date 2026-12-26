# STRINGBUILDER IN JAVA

## Definition

StringBuilder is a mutable sequence of characters used to create and manipulate strings efficiently. Unlike String objects, StringBuilder objects can be modified without creating new objects.

### Key Features

- Mutable
    
- Fast string manipulation
    
- Not thread-safe
    
- Introduced in Java 5
    
- Best for single-threaded environments
    

---

# Constructors

### StringBuilder()

Creates an empty StringBuilder with default capacity 16.

### StringBuilder(int capacity)

Creates an empty StringBuilder with specified capacity.

### StringBuilder(String str)

Creates a StringBuilder initialized with the specified string.

### StringBuilder(CharSequence seq)

Creates a StringBuilder initialized with the specified character sequence.

---

# Capacity

### Default Capacity

16 characters

### Capacity Growth Formula

New Capacity = (Old Capacity × 2) + 2

Example:  
16 → 34 → 70 → 142 → ...

---

# Methods of StringBuilder

## 1. append()

Adds data at the end of the StringBuilder.

### Return Type

StringBuilder

### Purpose

Used for concatenation.

---

## 2. insert()

Inserts data at a specified position.

### Return Type

StringBuilder

### Purpose

Adds characters without replacing existing data.

---

## 3. replace()

Replaces characters between specified indexes.

### Return Type

StringBuilder

### Purpose

Modifies a portion of the string.

---

## 4. delete()

Deletes characters from a specified range.

### Return Type

StringBuilder

### Purpose

Removes multiple characters.

---

## 5. deleteCharAt()

Deletes a character at the specified index.

### Return Type

StringBuilder

### Purpose

Removes a single character.

---

## 6. reverse()

Reverses the character sequence.

### Return Type

StringBuilder

### Purpose

Used for reversing strings.

---

## 7. charAt()

Returns the character at a specified index.

### Return Type

char

### Purpose

Accesses individual characters.

---

## 8. setCharAt()

Changes the character at a specified index.

### Return Type

void

### Purpose

Updates an existing character.

---

## 9. length()

Returns the current number of characters.

### Return Type

int

### Purpose

Determines current string length.

---

## 10. capacity()

Returns current storage capacity.

### Return Type

int

### Purpose

Determines available storage space.

---

## 11. ensureCapacity()

Ensures minimum capacity.

### Return Type

void

### Purpose

Increases capacity when necessary.

---

## 12. trimToSize()

Reduces capacity to match current length.

### Return Type

void

### Purpose

Optimizes memory usage.

---

## 13. setLength()

Changes the length of the StringBuilder.

### Return Type

void

### Purpose

Increases or decreases size.

---

## 14. substring()

Returns part of the character sequence as a String.

### Return Type

String

### Purpose

Extracts a portion of text.

---

## 15. subSequence()

Returns a subsequence of characters.

### Return Type

CharSequence

### Purpose

Extracts a character sequence.

---

## 16. indexOf()

Returns index of first occurrence of specified string.

### Return Type

int

### Purpose

Search operation.

---

## 17. lastIndexOf()

Returns index of last occurrence of specified string.

### Return Type

int

### Purpose

Reverse search operation.

---

## 18. toString()

Converts StringBuilder into String.

### Return Type

String

### Purpose

Creates immutable String object.

---

## 19. getChars()

Copies characters into a character array.

### Return Type

void

### Purpose

Transfers data to arrays.

---

## Unicode Methods

### 20. codePointAt()

Returns Unicode value at specified index.

### Return Type

int

---

### 21. codePointBefore()

Returns Unicode value before specified index.

### Return Type

int

---

### 22. codePointCount()

Counts Unicode code points within range.

### Return Type

int

---

### 23. offsetByCodePoints()

Calculates new index based on Unicode code points.

### Return Type

int

---

# Overloaded append() Methods

- append(String)
    
- append(char)
    
- append(int)
    
- append(long)
    
- append(float)
    
- append(double)
    
- append(boolean)
    
- append(Object)
    
- append(char[])
    
- append(CharSequence)
    
- append(StringBuffer)
    

---

# Overloaded insert() Methods

- insert(int,String)
    
- insert(int,char)
    
- insert(int,int)
    
- insert(int,long)
    
- insert(int,float)
    
- insert(int,double)
    
- insert(int,boolean)
    
- insert(int,Object)
    
- insert(int,char[])
    

---

# Method Chaining

Most StringBuilder methods return the same object, allowing multiple method calls in a single statement.

Example:  
append().insert().replace().reverse()

---

# String vs StringBuffer vs StringBuilder

|Feature|String|StringBuffer|StringBuilder|
|---|---|---|---|
|Mutable|No|Yes|Yes|
|Thread Safe|No|Yes|No|
|Synchronized|No|Yes|No|
|Performance|Slow|Medium|Fast|
|Memory Efficient|No|Yes|Yes|

---

# Advantages of StringBuilder

1. Faster than String concatenation.
    
2. Memory efficient.
    
3. Supports dynamic modifications.
    
4. Provides many built-in methods.
    
5. Suitable for intensive string operations.
    

---

# Limitations of StringBuilder

1. Not thread-safe.
    
2. Cannot be safely shared between multiple threads.
    
3. Less secure than String for sensitive data.
    

---

# Interview Points

1. StringBuilder is mutable.
    
2. Default capacity is 16.
    
3. Capacity increases using:  
    New Capacity = (Old Capacity × 2) + 2
    
4. StringBuilder is not synchronized.
    
5. Faster than StringBuffer.
    
6. substring() returns String.
    
7. append() is the most commonly used method.
    
8. Best choice for single-threaded applications.
    
9. toString() converts StringBuilder into String.
    
10. StringBuilder was introduced in Java 5.
    

# Conclusion

StringBuilder is a mutable, high-performance class used for efficient string manipulation. It provides numerous methods for insertion, deletion, replacement, searching, and modification of character sequences while avoiding the overhead of creating multiple String objects.