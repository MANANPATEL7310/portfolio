# Java Fundamentals

[← README](README.md) · [Master Quick Reference](15-Master-Quick-Reference.md)

Snippets assume `import java.util.*;`.

## Contents

- **Variables and Loops:** [Variable Declaration](#variable-declaration) · [Loops](#loops) · [do-while Loop](#do-while-loop) · [Enhanced For Loop](#enhanced-for-loop) · [var Keyword](#var-keyword)
- **Casting and Operators:** [Type Casting](#type-casting) · [Char and Digit Conversion](#char-and-digit-conversion) · [Ternary Operator](#ternary-operator) · [Ceiling Division and Modulo](#ceiling-division-and-modulo) · [Safe Negative Modulo](#safe-negative-modulo)
- **Math:** [Common Math Functions](#common-math-functions) · [Sentinel Values](#sentinel-values) · [GCD (Euclid)](#gcd-euclid) · [Digit Extraction](#digit-extraction) · [Sieve of Eratosthenes](#sieve-of-eratosthenes) · [Fast Power](#fast-power) · [Modular Power](#modular-power)
- **Bit Manipulation:** [XOR, AND, Shifts](#xor-and-shifts) · [Count Set Bits](#count-set-bits) · [Bit Tricks](#bit-tricks)
- **Character Methods:** [Letter and Case Checks](#letter-and-case-checks) · [More Character Methods](#more-character-methods)
- **Conversions:** [int to String](#int-to-string) · [String to int / long](#string-to-int--long)
- **Lambdas and Ordering:** [Lambda Syntax](#lambda-syntax) · [Comparable Template](#comparable-template) · [Comparator Template](#comparator-template)

## Variables and Loops
### Variable Declaration

**USED IN MY SOLUTIONS** · #18, #98, #69, #462

**Syntax:**

```java
int count = 0;
long sum = 0L;                  // use for large sums/products
double avg = 0.0;
boolean found = false;
char c = 'a';
String str = "";
final int MOD = 1_000_000_007;
```

**Note:** `int` holds about ±2.1e9; cast before multiplying, not after.

### Loops

**USED IN MY SOLUTIONS** · #26, #58, #202

**Syntax:**

```java
for (int i = 0; i < n; i++) { }
for (int i = n - 1; i >= 0; i--) { }
for (int i = 0, j = n - 1; i < j; i++, j--) { }
while (x > 0) { x /= 10; }
```

### do-while Loop

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
do { x--; } while (x > 0);
```

### Enhanced For Loop

**USED IN MY SOLUTIONS** · #20, #46, #207

**Syntax:**

```java
for (int num : nums) { }
for (char c : s.toCharArray()) { }
for (int[] edge : edges) { int from = edge[0], to = edge[1]; }
```

**Note:** Assigning to the loop variable does not change the array.

### var Keyword

**USED IN MY SOLUTIONS** · #1807

**Syntax:**

```java
var names = new HashMap<String, String>();
```

## Casting and Operators
### Type Casting

**USED IN MY SOLUTIONS** · #18, #69, #875

**Syntax:**

```java
long prod = (long) mid * mid;          // avoid int overflow
double q = (double) x / k;             // avoid integer division
int root = (int) Math.sqrt(x);
```

### Char and Digit Conversion

**USED IN MY SOLUTIONS** · #37, #208, #2243

**Syntax:**

```java
int d = ch - '0';                // '7' -> 7
int idx = ch - 'a';              // 'c' -> 2
char digit = (char) (d + '0');   // 7 -> '7'
char letter = (char) ('a' + idx);
```

### Ternary Operator

**USED IN MY SOLUTIONS** · #4, #169, #412

**Syntax:**

```java
int max = x > k ? x : k;
String label = n % 15 == 0 ? "FizzBuzz" : n % 3 == 0 ? "Fizz" : String.valueOf(n);
```

### Ceiling Division and Modulo

**USED IN MY SOLUTIONS** · #875, #1524

**Syntax:**

```java
int ceil = (x + k - 1) / k;            // positive values only
long total = (long) x * k % 1_000_000_007;
```

**Note:** `x + k - 1` can overflow near `Integer.MAX_VALUE`; `(x - 1) / k + 1` is safe for `x > 0`.

### Safe Negative Modulo

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int wrapped = ((x % n) + n) % n;       // or Math.floorMod(x, n)
```

## Math
### Common Math Functions

**USED IN MY SOLUTIONS** · #11, #110, #875, #1344

**Syntax:**

```java
int hi = Math.max(x, k);
int lo = Math.min(x, k);
int diff = Math.abs(x - k);
double root = Math.sqrt(x);
double up = Math.ceil((double) x / k);
double pw = Math.pow(x, 2);
double down = Math.floor(3.7);
int max3 = Math.max(x, Math.max(k, n));
```

**Note:** `Math.pow`, `sqrt`, `ceil`, `floor` return `double`.

### Sentinel Values

**USED IN MY SOLUTIONS** · #98, #121

**Syntax:**

```java
int min = Integer.MAX_VALUE, max = Integer.MIN_VALUE;
long lo = Long.MIN_VALUE, hi = Long.MAX_VALUE;
```

### GCD (Euclid)

**USED IN MY SOLUTIONS** · #1979, #3867

**Syntax:**

```java
int gcd(int a, int b) {
    while (b != 0) { int t = b; b = a % b; a = t; }
    return a;
}
long lcm(int a, int b) { return (long) a / gcd(a, b) * b; }
```

**Note:** `gcd` is from your solutions; the `lcm` line is an addition.

**Complexity:** O(log min(a, b))

### Digit Extraction

**USED IN MY SOLUTIONS** · #7, #202

**Syntax:**

```java
while (x != 0) {
    int digit = x % 10;
    x /= 10;
}
```

**Complexity:** O(number of digits)

### Sieve of Eratosthenes

**USED IN MY SOLUTIONS** · #204

**Syntax:**

```java
boolean[] composite = new boolean[n + 1];
for (int i = 2; (long) i * i <= n; i++)
    if (!composite[i])
        for (int j = i * i; j <= n; j += i) composite[j] = true;
```

**Complexity:** O(n log log n)

### Fast Power

**USED IN MY SOLUTIONS** · #50

**Syntax:**

```java
double power(double base, long e) {
    if (e == 0) return 1;
    if (e < 0) return 1 / power(base, -e);
    double half = power(base, e / 2);
    return e % 2 == 0 ? half * half : base * half * half;
}
```

**Complexity:** O(log e)

### Modular Power

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
long modPow(long b, long e, long mod) {
    long res = 1;
    b %= mod;
    while (e > 0) {
        if ((e & 1) == 1) res = res * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return res;
}
```

**Complexity:** O(log e)

## Bit Manipulation
### XOR, AND, Shifts

**USED IN MY SOLUTIONS** · #136, #1248, #3841

**Syntax:**

```java
int res = 0;
for (int num : nums) res ^= num;      // single number
int odd = x & 1;
int mask = 1 << (ch - 'a');
```

### Count Set Bits

**USED IN MY SOLUTIONS** · #3841

**Syntax:**

```java
int ones = Integer.bitCount(x);
```

### Bit Tricks

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean isSet = ((x >> i) & 1) == 1;
x |= 1 << i;                 // set
x &= ~(1 << i);              // clear
x ^= 1 << i;                 // toggle
int lowBit = x & -x;
boolean pow2 = x > 0 && (x & (x - 1)) == 0;
for (int mask = 0; mask < (1 << n); mask++) { }   // all subsets
```

## Character Methods
### Letter and Case Checks

**USED IN MY SOLUTIONS** · #125

**Syntax:**

```java
boolean alnum = Character.isLetterOrDigit(ch);
char low = Character.toLowerCase(ch);
boolean isLower = ch >= 'a' && ch <= 'z';
boolean isDigit = ch >= '0' && ch <= '9';
```

### More Character Methods

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
boolean d = Character.isDigit(ch);
boolean l = Character.isLetter(ch);
boolean up = Character.isUpperCase(ch);
boolean lw = Character.isLowerCase(ch);
boolean ws = Character.isWhitespace(ch);
char upper = Character.toUpperCase(ch);
int val = Character.getNumericValue(ch);
```

## Conversions
### int to String

**USED IN MY SOLUTIONS** · #9, #443, #412

**Syntax:**

```java
String a1 = Integer.toString(x);
String a2 = String.valueOf(x);
```

### String to int / long

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
int p = Integer.parseInt("123");
long q = Long.parseLong("123456789012");
Integer boxed = Integer.valueOf("42");
String bin = Integer.toBinaryString(10);      // "1010"
int fromBin = Integer.parseInt("1010", 2);    // 10
```

**Note:** `parseInt` throws `NumberFormatException` on spaces or out-of-range text.

## Lambdas and Ordering
### Lambda Syntax

**USED IN MY SOLUTIONS** · #56, #435

**Syntax:**

```java
Comparator<int[]> byStart = (p, q) -> Integer.compare(p[0], q[0]);
Comparator<int[]> startThenEnd = (p, q) -> {
    if (p[0] != q[0]) return Integer.compare(p[0], q[0]);
    return Integer.compare(p[1], q[1]);
};
```

### Comparable Template

**USED IN MY SOLUTIONS** · #347

**Syntax:**

```java
class KeyVal implements Comparable<KeyVal> {
    int key, val;
    KeyVal(int key, int val) { this.key = key; this.val = val; }

    @Override
    public int compareTo(KeyVal other) {
        return Integer.compare(this.val, other.val);
    }
}
```

**Note:** Negative means `this` comes first.

### Comparator Template

**ADDITIONAL USEFUL SYNTAX**

**Syntax:**

```java
class ByFirst implements Comparator<int[]> {
    @Override
    public int compare(int[] p, int[] q) {
        return Integer.compare(p[0], q[0]);
    }
}
```

**Note:** Lambda forms are in [Sorting](04-Sorting.md).
