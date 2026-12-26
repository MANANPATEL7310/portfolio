## Variables:
* variables are used to store data values. JavaScript uses three main keywords to declare variables:
```
var a = 1;
let b = 2;
const c = 3;

console.log(a, b, c); // 1 2 3
```

## Data Types:

* Number, string, Boolean (true, false) , Null , Undefined , Symbol , BigInt
 * typeof  is use for check the type of the any variable.*
    e.x: let a=25
       console.log(typeof a) // Number



## Operators:

### 1. Arithmetic Operator:


|Operator|Description|Example (`let x = 5, y = 2`)|Result|
|---|---|---|---|
|`+`|Addition|`x + y`|`7`|
|`-`|Subtraction|`x - y`|`3`|
|`*`|Multiplication|`x * y`|`10`|
|`/`|Division|`x / y`|`2.5`|
|`%`|Modulus (Remainder)|`x % y`|`1`|
|`**`|Exponentiation|`x ** y`|`25`|
|`++`|Increment|`x++`|`6`|
|`--`|Decrement|`x--`|`4`|

(oparand) (operator) (oparand)

### 2. Assignment Operator:

|Operator|Example|Same as|
|---|---|---|
|`=`|`x = y`|Assign `y` to `x`|
|`+=`|`x += y`|`x = x + y`|
|`-=`|`x -= y`|`x = x - y`|
|`*=`|`x *= y`|`x = x * y`|
|`/=`|`x /= y`|`x = x / y`|
|`%=`|`x %= y`|`x = x % y`|
### 3. Comparison Operator:

|Operator|Description|Example|Result|
|---|---|---|---|
|`==`|Equal (loose)|`5 == "5"`|`true`|
|`===`|Equal (strict)|`5 === "5"`|`false`|
|`!=`|Not equal (loose)|`5 != "5"`|`false`|
|`!==`|Not equal (strict)|`5 !== "5"`|`true`|
|`>`|Greater than|`5 > 3`|`true`|
|`<`|Less than|`5 < 3`|`false`|
|`>=`|Greater than or equal|`5 >= 5`|`true`|
|`<=`|Less than or equal|`5 <= 4`|`false`|

### 4. Logical Operators:

| Operator | Description | Example         | Result  |
| -------- | ----------- | --------------- | ------- |
| `&&`     | AND         | `true && false` | `false` |
| `        |             | `               | OR      |
| `!`      | NOT         | `!true`         | `false` |

### 5. String Operators:

|Operator|Description|Example|Result|
|---|---|---|---|
|`+`|Concatenation|`"Hello " + "JS"`|`"Hello JS"`|
|`+=`|Append to string|`text += "JS"`|Adds to `text`|

### 6. Type Operators:
| Operator     | Description                                | Example                     |
| ------------ | ------------------------------------------ | --------------------------- |
| `typeof`     | Returns type of variable                   | `typeof "abc"` → `"string"` |
| `instanceof` | Checks if object is an instance of a class | `x instanceof Array`        |

## NaN:

* Not-A-Number
* represent the invalide value of maths like : 0/0 , NaN-1 

## Operator Precedence:
  1. ( )
  2. **  => right to left
  3. * , / , % => left to right
  4. + , -  => left to right

  
## Identifier Rules:

- Must start with a **letter**, **underscore (`_`)**, or **dollar sign (`$`)**
- Cannot start with a **digit (0–9)**
- Can contain **letters**, **digits**, **underscores**, and **dollar signs**
- Cannot use **JavaScript reserved keywords** (e.g., `if`, `var`, `function`)
- **Case-sensitive** (`Name` ≠ `name`)
- **No spaces** allowed in identifiers
- Should be **meaningful and readable** (recommended, not a strict rule)
* In the Js  camelCase  is used. *
## TypeScript:

* TypeScript is the strict version of the js.
* in the js we able to change the data type of the variable so we called it dynamic typed ,where TypeScript is not allow to change the data type of the variable that's why it called strict version of the js.*

## console.log():

`console.log()` is a **built-in function** used to **print/output messages** to the browser’s **console**.

* console.log("Apna College") // Apna college
* console.log(1234) // 1234
* console.log(2+2) // 4
* console.log("Apna","college",123) // apna  college  123  // print the words by using the space including.
## Linking Js file:

To connect a **`.js` file** to an **HTML file**, use the `<script>` tag.
<script src="filename.js"></script>

e.x:
<!DOCTYPE html>
<html>
<head>
  <title>Link JS</title>
</head>
<body>
  <h1>Hello</h1>

  <!-- Link JS file -->
  <script src="script.js"></script>
</body>
</html>

* Always place `<script>` at the **end of `<body>`.

## Template Literals:

Template literals are a way to work with strings in a more flexible and readable manner. They allow:

1. **Multi-line strings**
2. **String interpolation (embed expressions)**
3. **Expression evaluation**

### ✅ Syntax:

Use **backticks**  ( \` \` ) instead of single or double quotes.
### 🔹 Example 1: String Interpolation
```

 let name = "Manan";
 let age = 22;

let intro = `My name is ${name} and I am ${age} years old.`;
console.log(intro);
```

// My name is Manan and I am 22 years old.

### 🔹 Example 2: Multi-line String
```

let message = `Hello,
This is a multi-line
string using template literals.`;
console.log(message);
```

// Hello,
This is a multi-line
string using template literals.

### 🔹 Example 3: Expression Evaluation
```
let a = 10;
let b = 5;

console.log(`The sum of ${a} and ${b} is ${a + b}.`);

```
//  The sum of 10 and 5 is 15.

## Conditional Statements: 

### ✅ 1. **`if` Statement**

Executes a block of code if the condition is `true`.
```

let age = 20;

if (age >= 18) {
  console.log("You are an adult.");
}
```

🟢 Output:
You are an adult.

### ✅ 2. **`if-else` Statement**

Runs one block if the condition is true, otherwise runs the `else` block.
```
let age = 16;

if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

```
🟢 Output:
You are a minor.

### ✅ 3. **`else if` Ladder**

Checks multiple conditions one after another.

```
let marks = 75;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 70) {
  console.log("Grade B");
} else if (marks >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

```
🟢 Output:
Grade B

### ✅ 4. **Nested `if-else`**

An `if-else` block inside another `if` or `else`.
```
let age = 25;
let hasID = true;

if (age >= 18) {
  if (hasID) {
    console.log("Entry allowed.");
  } else {
    console.log("ID required.");
  }
} else {
  console.log("Not allowed.");
}

```
🟢 Output:
Entry allowed.

### ✅ 5. **`switch` Statement**

Used for checking multiple exact matches (useful when comparing a variable to many constant values).
```
let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Other day");
}

```
🟢 Output:
Wednesday

**Note:** `break` is important to stop further checking after a match.

📌 Summary:

| Statement Type   | Use When                                 |
| ---------------- | ---------------------------------------- |
| `if`             | Single condition                         |
| `if-else`        | Two options (true/false)                 |
| `else if` ladder | Multiple different conditions            |
| Nested `if-else` | Conditions inside other conditions       |
| `switch`         | Match one value against many fixed cases |

## truthy & falsy:

Everything in JS is true or false (in boolean context).

This doesn't mean their value itself is false or true , but they are treated as false or true if taken in boolean context.

### Falsy values:

false, 0 (zero) , -0 , 0n(BigInt value) , " " (empty string) , null ,undefined, NaN

### Truthy values:
Everything else



## alert and prompt:

### ✅ 1. alert():

- Used to **show a message** to the user in a popup.
- It only **displays information** — no input.

🔹 Syntax:
```
alert("Your message here");
```

🔹 Example:
```
alert("Welcome to my website!");

```
🟢 Output:

> A popup box appears with:  
> ✅ "Welcome to my website!" and an OK button.

sometimes we write that,
console.log("this is a simple log");
 but console.error() and console.warn also exist.
 
###         ✅ 1. `console.error()`

- Used to **log error messages** to the console.
- The message appears in **red color** in most browsers.
- Helps in debugging and showing serious issues.

🔹 Example:
```
let x = -5;
if (x < 0) {
  console.error("Error: x cannot be negative.");
}

```
🟢 Output in browser console:

❌ Error: x cannot be negative.  ← (in red)

###             ✅ 2. `console.warn()`

- Used to **log warning messages**.
- The message appears in **yellow or orange**.
- Used for **less serious issues** or deprecations.

🔹 Example:
```
let age = 120;
if (age > 100) {
  console.warn("Warning: Age value seems unusually high.");
}
```
🟢 Output in browser console:

⚠️ Warning: Age value seems unusually high.  ← (in yellow/orange)

📌 Summary Table:

|Console Method|Purpose|Color in Console|Use When|
|---|---|---|---|
|`console.error()`|Log serious errors|🔴 Red|Critical failures, invalid inputs|
|`console.warn()`|Log warnings/messages|🟡 Yellow/Orange|Non-critical issues, risky values|






### ✅ 2. prompt():
  
- Used to **ask the user for input**.
- Returns the **user’s input as a string**.
- You can store the input in a variable.

🔹 Syntax:
```
let input = prompt("Enter your name:");

```

🔹 Example:
```
let name = prompt("What is your name?");
alert("Hello, " + name + "!");

```

🟢 Output:

1. A popup asks: "What is your name?"
2. User types: `Manan`
3. Then another popup shows: `Hello, Manan!`

### 🔸 Notes:

- Both are **modal dialogs** — they pause JS execution until the user responds.
- These work only in **browsers** (not in Node.js or backend).

### ⚠️ Tips:

- If user clicks **Cancel** in `prompt()`, it returns `null`.
- Always validate prompt input before using.



## 🔸Parse methods in the javaScript:
 
 In JavaScript, **`parse` methods** are used to **convert strings into numbers or objects**. The most common ones are:
### ✅ 1. parseInt()

- Converts a **string to an integer** (whole number).
- Ignores everything after the first non-numeric character.

🔹 Syntax:
```
parseInt(string, radix)

```

* `radix` is the base (10 for decimal, 16 for hex, etc.)

🔹 Example:
```
parseInt("123");       // ➝ 123
parseInt("123abc");    // ➝ 123
parseInt("abc123");    // ➝ NaN
parseInt("101", 2);    // ➝ 5 (binary to decimal)
```

### ✅ 2. parseFloat()

- Converts a **string to a floating-point (decimal) number**.
- Allows decimals (unlike `parseInt()`).

🔹 Example:
```
parseFloat("3.14");       // ➝ 3.14
parseFloat("3.14abc");    // ➝ 3.14
parseFloat("abc3.14");    // ➝ NaN

```

### ✅ 3. `JSON.parse()`

- Converts a **JSON-formatted string into a JavaScript object**.
- Used when receiving data from APIs.

🔹 Example:
```
let jsonStr = '{"name":"Manan", "age":22}';
let obj = JSON.parse(jsonStr);

console.log(obj.name);  // ➝ Manan
console.log(obj.age);   // ➝ 22

```


### 🛑 Important Notes:

|Function|Converts To|When to Use|
|---|---|---|
|`parseInt()`|Integer (Number)|Convert numeric strings (e.g., `"42"`)|
|`parseFloat()`|Decimal (Number)|Convert decimal strings (e.g., `"3.14"`)|
|`JSON.parse()`|JS Object/Array|Convert full JSON strings|
