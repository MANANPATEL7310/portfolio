# Strings and StringBuilder

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **String:** [charAt() and length()](#charat-and-length) · [toCharArray()](#tochararray) · [new String(char[])](#new-stringchar) · [substring()](#substring) · [indexOf()](#indexof) · [lastIndexOf()](#lastindexof) · [contains()](#contains) · [equals()](#equals) · [compareTo()](#compareto) · [equalsIgnoreCase, isEmpty](#equalsignorecase-isempty) · [split() and trim()](#split-and-trim) · [replace() and toLowerCase()](#replace-and-tolowercase) · [toUpperCase, join, chars](#touppercase-join-chars) · [String.valueOf()](#stringvalueof) · [Integer.parseInt()](#integerparseint) · [Sort Characters (Anagram Key)](#sort-characters-anagram-key)
- **StringBuilder:** [Initialization and append()](#initialization-and-append) · [length() and Remove Last Character](#length-and-remove-last-character) · [reverse()](#reverse) · [insert(), delete(), setCharAt()](#insert-delete-setcharat)
- **Frequency and Palindromes:** [Character Frequency with int[26]](#character-frequency-with-int26) · [Character Frequency with HashMap](#character-frequency-with-hashmap) · [Palindrome Check](#palindrome-check) · [Expand Around Center](#expand-around-center)
- **Trie:** [Trie (Lowercase)](#trie-lowercase)
- **String Matching:** [KMP Search](#kmp-search)

## String
### charAt() and length()

**USED IN MY SOLUTIONS** · #3, #58

**Syntax:**

```java
int len = s.length();
char first = s.charAt(0);
char last = s.charAt(s.length() - 1);
```

**Complexity:** O(1)

### toCharArray()

**USED IN MY SOLUTIONS** · #20, #208

**Syntax:**

```java
for (char c : s.toCharArray()) { }
```

**Complexity:** O(n)

### new String(char[])

**USED IN MY SOLUTIONS** · #3517

**Syntax:**

```java
String back = new String(chars);
```

**Complexity:** O(n)

### substring()

**USED IN MY SOLUTIONS** · #28, #131, #648

**Syntax:**

```java
String head = s.substring(0, 2);     // [begin, end)
String tail = s.substring(2);
```

**Complexity:** O(length of result)

### indexOf()

**USED IN MY SOLUTIONS** · #1807

**Syntax:**

```java
int close = s.indexOf(")", left + 1);    // -1 if absent
```

**Complexity:** O(n)

### lastIndexOf()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int pos = s.lastIndexOf('a');
int pos2 = s.lastIndexOf("ab");
boolean starts = s.startsWith("ab");
boolean ends = s.endsWith("yz");
```

**Complexity:** O(n) for `lastIndexOf` of a char

### contains()

**USED IN MY SOLUTIONS** · #1967, #2086

**Syntax:**

```java
boolean has = s.contains("abc");
```

**Complexity:** O(n × m) worst case

### equals()

**USED IN MY SOLUTIONS** · #28

**Syntax:**

```java
if (s.equals(t)) { }
```

**Note:** `==` compares references, not text.

**Complexity:** O(n)

### compareTo()

**USED IN MY SOLUTIONS** · #692, #2904

**Syntax:**

```java
if (s.compareTo(t) < 0) { }      // s is lexicographically smaller
```

**Complexity:** O(n)

### equalsIgnoreCase, isEmpty

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean same = s.equalsIgnoreCase(t);
boolean none = s.isEmpty();
boolean blank = s.isBlank();
String rep = "ab".repeat(3);
```

### split() and trim()

**USED IN MY SOLUTIONS** · #151

**Syntax:**

```java
String[] words = s.trim().split("\\s+");
```

**Complexity:** O(n)

### replace() and toLowerCase()

**USED IN MY SOLUTIONS** · #2086

**Syntax:**

```java
String cleaned = s.replace("H", "");
int removed = s.length() - cleaned.length();    // occurrences of "H"
```

**Complexity:** O(n)

### toUpperCase, join, chars

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
String lower = s.toLowerCase();
String upper = s.toUpperCase();
String joined = String.join(",", Arrays.asList("a", "b"));
long vowels = s.chars().filter(c -> "aeiou".indexOf(c) >= 0).count();
String formatted = String.format("%.2f", 3.14159);
```

### String.valueOf()

**USED IN MY SOLUTIONS** · #412, #506

**Syntax:**

```java
String num = String.valueOf(x);
```

### Integer.parseInt()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int num = Integer.parseInt("42");
```

### Sort Characters (Anagram Key)

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
char[] cs = s.toCharArray();
Arrays.sort(cs);
String key = new String(cs);
```

**Complexity:** O(n log n)

## StringBuilder
### Initialization and append()

**USED IN MY SOLUTIONS** · #51, #67, #151

**Syntax:**

```java
StringBuilder out = new StringBuilder();
StringBuilder seeded = new StringBuilder("abc");
out.append('x').append("yz").append(42);
String result = out.toString();
```

**Complexity:** amortized O(1) per appended char

### length() and Remove Last Character

**USED IN MY SOLUTIONS** · #2390, #3612

**Syntax:**

```java
if (sb.length() > 0) sb.deleteCharAt(sb.length() - 1);
```

**Complexity:** O(1) at the end, O(n) elsewhere

### reverse()

**USED IN MY SOLUTIONS** · #316, #2390, #3612

**Syntax:**

```java
String reversed = new StringBuilder(s).reverse().toString();
```

**Complexity:** O(n)

### insert(), delete(), setCharAt()

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
StringBuilder b = new StringBuilder("hello");
b.insert(0, "x");            // O(n)
b.delete(1, 3);              // [start, end), O(n)
b.setCharAt(0, 'H');         // O(1)
b.replace(0, 2, "yy");
b.setLength(b.length() - 1); // O(1) truncate, handy in backtracking
int at = b.indexOf("l");
```

## Frequency and Palindromes
### Character Frequency with int[26]

**USED IN MY SOLUTIONS** · #621, #2024, #3016

**Syntax:**

```java
int[] freq = new int[26];
for (char c : s.toCharArray()) freq[c - 'a']++;
```

**Note:** Lowercase letters only; use `'A'` for uppercase, `int[128]` for ASCII.

**Complexity:** O(n)

### Character Frequency with HashMap

**USED IN MY SOLUTIONS** · #451

**Syntax:**

```java
Map<Character, Integer> freq = new HashMap<>();
for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
```

**Complexity:** O(n)

### Palindrome Check

**USED IN MY SOLUTIONS** · #9, #131

**Syntax:**

```java
boolean isPalindrome(String str, int l, int r) {
    while (l < r)
        if (str.charAt(l++) != str.charAt(r--)) return false;
    return true;
}
```

**Complexity:** O(n)

### Expand Around Center

**USED IN MY SOLUTIONS** · #647

**Syntax:**

```java
int expand(String str, int l, int r) {
    int count = 0;
    while (l >= 0 && r < str.length() && str.charAt(l) == str.charAt(r)) {
        count++; l--; r++;
    }
    return count;
}
// for each i: expand(s, i, i) + expand(s, i, i + 1)
```

**Complexity:** O(n²) over all centers

## Trie
### Trie (Lowercase)

**USED IN MY SOLUTIONS** · #208, #648

**Syntax:**

```java
class Trie {
    class Node {
        Node[] children = new Node[26];
        boolean eow;
    }
    private final Node root = new Node();

    void insert(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            if (cur.children[c - 'a'] == null) cur.children[c - 'a'] = new Node();
            cur = cur.children[c - 'a'];
        }
        cur.eow = true;
    }

    boolean search(String word) {
        Node node = find(word);
        return node != null && node.eow;
    }

    boolean startsWith(String prefix) { return find(prefix) != null; }

    private Node find(String str) {
        Node cur = root;
        for (char c : str.toCharArray()) {
            cur = cur.children[c - 'a'];
            if (cur == null) return null;
        }
        return cur;
    }
}
```

**Complexity:** O(word length) per operation

## String Matching
### KMP Search

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int kmp(String text, String pat) {
    if (pat.isEmpty()) return 0;
    int[] lps = new int[pat.length()];
    for (int i = 1, len = 0; i < pat.length(); i++) {
        while (len > 0 && pat.charAt(i) != pat.charAt(len)) len = lps[len - 1];
        if (pat.charAt(i) == pat.charAt(len)) len++;
        lps[i] = len;
    }
    for (int i = 0, j = 0; i < text.length(); i++) {
        while (j > 0 && text.charAt(i) != pat.charAt(j)) j = lps[j - 1];
        if (text.charAt(i) == pat.charAt(j)) j++;
        if (j == pat.length()) return i - j + 1;
    }
    return -1;
}
```

**Complexity:** O(n + m)
