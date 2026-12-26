# JAVA DATA STRUCTURE CONVERSIONS NOTES

## Definition

Data Structure Conversion refers to transforming data from one Java data structure to another for easier processing, optimization, sorting, searching, frequency counting, duplicate removal, and competitive programming problem solving.

---

# Required Imports

```java
import java.util.*;
import java.util.stream.*;
```

---

# ARRAY ↔ ARRAYLIST

## int[] → ArrayList

### Purpose

Convert primitive array into dynamic list.

### Methods

- Loop
    
- Streams + boxed()
    

### Syntax

```java
ArrayList<Integer> list = new ArrayList<>();

for(int x : arr){
    list.add(x);
}
```

OR

```java
List<Integer> list =
        Arrays.stream(arr)
              .boxed()
              .collect(Collectors.toList());
```

---

## Integer[] → ArrayList

### Purpose

Convert wrapper array into ArrayList.

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(Arrays.asList(arr));
```

---

## ArrayList → int[]

### Purpose

Convert dynamic list into primitive array.

### Syntax

```java
int[] arr =
        list.stream()
            .mapToInt(Integer::intValue)
            .toArray();
```

---

## ArrayList → Integer[]

### Purpose

Convert dynamic list into wrapper array.

### Syntax

```java
Integer[] arr =
        list.toArray(new Integer[0]);
```

---

# ARRAY ↔ HASHSET

## int[] → HashSet

### Purpose

Remove duplicates from array.

### Syntax

```java
HashSet<Integer> set =
        new HashSet<>();

for(int x : arr){
    set.add(x);
}
```

---

## HashSet → int[]

### Purpose

Convert set into primitive array.

### Syntax

```java
int[] arr =
        set.stream()
           .mapToInt(Integer::intValue)
           .toArray();
```

---

## HashSet → ArrayList

### Purpose

Convert set into list.

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(set);
```

---

# ARRAYLIST ↔ HASHSET

## ArrayList → HashSet

### Purpose

Remove duplicates.

### Syntax

```java
HashSet<Integer> set =
        new HashSet<>(list);
```

---

## HashSet → ArrayList

### Purpose

Store unique values in list format.

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(set);
```

---

# ARRAY ↔ HASHMAP

## Frequency Map

### Purpose

Count occurrences of elements.

### Syntax

```java
HashMap<Integer,Integer> map =
        new HashMap<>();

for(int x : arr){
    map.put(
            x,
            map.getOrDefault(x,0)+1
    );
}
```

---

## Value → Index Map

### Purpose

Store value and its index.

### Syntax

```java
HashMap<Integer,Integer> map =
        new HashMap<>();

for(int i=0;i<arr.length;i++){
    map.put(arr[i],i);
}
```

---

# HASHMAP ↔ ARRAYLIST

## Keys → ArrayList

### Purpose

Store all keys in list.

### Syntax

```java
ArrayList<Integer> keys =
        new ArrayList<>(map.keySet());
```

---

## Values → ArrayList

### Purpose

Store all values in list.

### Syntax

```java
ArrayList<Integer> values =
        new ArrayList<>(map.values());
```

---

## HashMap Traversal

### Purpose

Access keys and values together.

### Syntax

```java
for(Map.Entry<Integer,Integer> entry
        : map.entrySet()){

    int key = entry.getKey();
    int value = entry.getValue();
}
```

---

# STRING ↔ CHAR ARRAY

## String → char[]

### Purpose

Access individual characters.

### Syntax

```java
char[] arr =
        s.toCharArray();
```

---

## char[] → String

### Purpose

Create String from characters.

### Syntax

```java
String s =
        new String(arr);
```

---

# STRING ↔ ARRAYLIST

## String → ArrayList

### Purpose

Store characters dynamically.

### Syntax

```java
ArrayList<Character> list =
        new ArrayList<>();

for(char ch : s.toCharArray()){
    list.add(ch);
}
```

---

## ArrayList → String

### Purpose

Convert character list into string.

### Syntax

```java
StringBuilder sb =
        new StringBuilder();

for(char ch : list){
    sb.append(ch);
}

String s =
        sb.toString();
```

---

# STRING ↔ ARRAYLIST

## String → ArrayList

### Purpose

Split string.

### Syntax

```java
ArrayList<String> list =
        new ArrayList<>(
                Arrays.asList(
                        s.split(",")
                )
        );
```

---

## ArrayList → String

### Purpose

Join strings.

### Syntax

```java
String ans =
        String.join(",",list);
```

---

# STRING ↔ STRINGBUILDER

## String → StringBuilder

### Purpose

Mutable string operations.

### Syntax

```java
StringBuilder sb =
        new StringBuilder(s);
```

---

## StringBuilder → String

### Purpose

Immutable string creation.

### Syntax

```java
String s =
        sb.toString();
```

---

# STRINGBUILDER ↔ CHAR ARRAY

## StringBuilder → char[]

### Syntax

```java
char[] arr =
        sb.toString()
          .toCharArray();
```

---

## char[] → StringBuilder

### Syntax

```java
StringBuilder sb =
        new StringBuilder(
                new String(arr)
        );
```

---

# STRING ↔ INTEGER

## String → int

### Syntax

```java
int num =
        Integer.parseInt(s);
```

---

## int → String

### Syntax

```java
String s =
        String.valueOf(num);
```

OR

```java
String s =
        Integer.toString(num);
```

---

# STRING ↔ LONG

## String → long

### Syntax

```java
long num =
        Long.parseLong(s);
```

---

## long → String

### Syntax

```java
String s =
        String.valueOf(num);
```

---

# STRING ↔ DOUBLE

## String → double

### Syntax

```java
double d =
        Double.parseDouble(s);
```

---

## double → String

### Syntax

```java
String s =
        String.valueOf(d);
```

---

# STRING ↔ ARRAY

## String → int[]

### Purpose

Convert space-separated numbers into array.

### Syntax

```java
int[] arr =
        Arrays.stream(
                s.split(" ")
        )
        .mapToInt(Integer::parseInt)
        .toArray();
```

---

## int[] → String

### Syntax

```java
String s =
        Arrays.toString(arr);
```

---

# 2D ARRAY ↔ LIST

## int[][] → List<List>

### Purpose

Convert matrix into nested list.

### Syntax

```java
List<List<Integer>> list =
        new ArrayList<>();

for(int[] row : arr){

    List<Integer> temp =
            Arrays.stream(row)
                  .boxed()
                  .collect(Collectors.toList());

    list.add(temp);
}
```

---

# ARRAYLIST ↔ PRIORITYQUEUE

## ArrayList → PriorityQueue

### Syntax

```java
PriorityQueue<Integer> pq =
        new PriorityQueue<>(list);
```

---

## PriorityQueue → ArrayList

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(pq);
```

---

## Max Heap

### Syntax

```java
PriorityQueue<Integer> pq =
        new PriorityQueue<>(
                Collections.reverseOrder()
        );
```

---

# ARRAYLIST ↔ STACK

## ArrayList → Stack

### Syntax

```java
Stack<Integer> stack =
        new Stack<>();

stack.addAll(list);
```

---

## Stack → ArrayList

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(stack);
```

---

# ARRAYLIST ↔ QUEUE

## ArrayList → Queue

### Syntax

```java
Queue<Integer> q =
        new LinkedList<>(list);
```

---

## Queue → ArrayList

### Syntax

```java
ArrayList<Integer> list =
        new ArrayList<>(q);
```

---

# HASHMAP ↔ TREEMAP

## HashMap → TreeMap

### Purpose

Sort map by keys.

### Syntax

```java
TreeMap<Integer,Integer> tm =
        new TreeMap<>(hm);
```

---

## TreeMap → HashMap

### Syntax

```java
HashMap<Integer,Integer> hm =
        new HashMap<>(tm);
```

---

# HASHSET ↔ TREESET

## HashSet → TreeSet

### Purpose

Sort set elements.

### Syntax

```java
TreeSet<Integer> ts =
        new TreeSet<>(hs);
```

---

## TreeSet → HashSet

### Syntax

```java
HashSet<Integer> hs =
        new HashSet<>(ts);
```

---

# SORTING CONVERSIONS

## Array Sorting

### Ascending

```java
Arrays.sort(arr);
```

### Descending (Integer[])

```java
Arrays.sort(
        arr,
        Collections.reverseOrder()
);
```

---

## ArrayList Sorting

### Ascending

```java
Collections.sort(list);
```

### Descending

```java
Collections.sort(
        list,
        Collections.reverseOrder()
);
```

OR

```java
list.sort(
        Collections.reverseOrder()
);
```

---

# REVERSE CONVERSIONS

## Reverse String

```java
String rev =
        new StringBuilder(s)
        .reverse()
        .toString();
```

---

## Reverse ArrayList

```java
Collections.reverse(list);
```

---

# CHARACTER FREQUENCY MAP

## Purpose

Count character occurrences.

### Syntax

```java
HashMap<Character,Integer> map =
        new HashMap<>();

for(char ch : s.toCharArray()){

    map.put(
            ch,
            map.getOrDefault(ch,0)+1
    );
}
```

---

# ARRAY FREQUENCY MAP

## Purpose

Count element occurrences.

### Syntax

```java
HashMap<Integer,Integer> map =
        new HashMap<>();

for(int x : arr){

    map.put(
            x,
            map.getOrDefault(x,0)+1
    );
}
```

---

# IMPORTANT ONE-LINERS

## Frequency Count

```java
map.put(x,
        map.getOrDefault(x,0)+1);
```

## Contains Key

```java
map.containsKey(x);
```

## Contains Value

```java
map.containsValue(x);
```

## Contains Element

```java
set.contains(x);
```

## Remove From Set

```java
set.remove(x);
```

## Remove From Map

```java
map.remove(x);
```

## Last Character

```java
s.charAt(s.length()-1);
```

## Last Array Element

```java
arr[arr.length-1];
```

## Last ArrayList Element

```java
list.get(list.size()-1);
```

## Lowercase

```java
s.toLowerCase();
```

## Uppercase

```java
s.toUpperCase();
```

## Trim Spaces

```java
s.trim();
```

---

# MOST IMPORTANT CONVERSIONS FOR INTERVIEWS & CP

1. int[] ↔ ArrayList<Integer)
    
2. ArrayList ↔ HashSet
    
3. HashSet ↔ TreeSet
    
4. HashMap ↔ TreeMap
    
5. String ↔ char[]
    
6. String ↔ StringBuilder
    
7. String ↔ int
    
8. String ↔ long
    
9. String ↔ double
    
10. String ↔ ArrayList
    
11. String ↔ ArrayList
    
12. HashMap Keys → ArrayList
    
13. HashMap Values → ArrayList
    
14. ArrayList ↔ PriorityQueue
    
15. Frequency Map using getOrDefault()
    
16. Reverse String using StringBuilder
    
17. Sorting Arrays and ArrayLists
    
18. Duplicate Removal using HashSet
    
19. Frequency Counting using HashMap
    
20. TreeMap and TreeSet for Sorted Data
    

---

# Interview Points

1. Arrays.asList() works properly with wrapper arrays, not primitive arrays.
    
2. Streams + boxed() convert primitive values into wrapper objects.
    
3. HashSet automatically removes duplicates.
    
4. TreeSet stores sorted unique elements.
    
5. HashMap provides O(1) average lookup.
    
6. TreeMap provides O(log n) sorted lookup.
    
7. StringBuilder is preferred for frequent string modifications.
    
8. PriorityQueue implements Min Heap by default.
    
9. Collections.reverseOrder() creates descending order.
    
10. getOrDefault() is the most important method for frequency counting.
    

---

# Conclusion

Data structure conversion is one of the most frequently used concepts in DSA, Competitive Programming, and Coding Interviews. Mastering conversions between Arrays, ArrayLists, HashSets, HashMaps, Strings, StringBuilders, PriorityQueues, Stacks, Queues, TreeSets, and TreeMaps allows faster problem-solving and cleaner implementations.