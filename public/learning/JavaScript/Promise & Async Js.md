
## JS call stack:

#### 🔷 What is the Call Stack?

The **call stack** is a data structure in JavaScript that keeps track of function calls.  
It works on **LIFO** (Last In, First Out) principle — the last function called is the first to finish.

### 🔸 How It Works:

1. When a function is called, it's **pushed** onto the stack.
2. When the function finishes execution, it's **popped** from the stack
3. If functions call other functions, each call is stacked until the top one completes.

🔷 Example:
```
function greet() {
  console.log("Hello");
  askName();
}

function askName() {
  console.log("What's your name?");
  sayBye();
}

function sayBye() {
  console.log("Goodbye!");
}

greet();

```
📟 Output:

Hello
What's your name?
Goodbye!

### 🔸 Call Stack Steps:

1. `greet()` is called ➝ pushed to the stack.
2. Inside `greet()`, `askName()` is called ➝ pushed.
3. Inside `askName()`, `sayBye()` is called ➝ pushed.
4. `sayBye()` runs ➝ logs `"Goodbye!"` ➝ popped.
5. `askName()` finishes ➝ popped.
6. `greet()` finishes ➝ popped.

🧠 Visual Call Stack:

Initial Stack:         [ ]

Call greet():          [greet]
Call askName():        [greet, askName]
Call sayBye():         [greet, askName, sayBye]
sayBye() ends:         [greet, askName]
askName() ends:        [greet]
greet() ends:          [ ]


### 🔸 Summary:

- The **call stack** tracks function calls in order.
- It helps manage **execution context**.
- It throws a **"Maximum call stack size exceeded"** error when functions call themselves forever (infinite recursion).
## Breakpoints:

### 🔷 What is a Breakpoint?

A **breakpoint** is a marker used during **debugging** to pause the execution of JavaScript **at a specific line** of code.

It lets you **inspect the call stack**, variable values, and how the code flows **step-by-step**.

### 🔸 Purpose of Breakpoints in the Call Stack:

- See which functions are currently on the **call stack**
- Debug **errors**, logic issues, or unexpected values
- Step **into**, **over**, or **out** of functions during execution


### 🔷 How to Set a Breakpoint?

#### 1. Using Developer Tools (Chrome DevTools):

1. Open browser > Press `F12` or `Ctrl+Shift+I` (Inspect)
2. Go to the **Sources** tab
3. Find your `.js` file or script
4. Click on a **line number** → a **blue marker** appears (that’s the breakpoint)
5. Reload the page or trigger the function
6. The browser **pauses** at that line

🔷 Example Code:
```
function one() {
  two();
}

function two() {
  three();
}

function three() {
  console.log("Inside function three");
}

one();

```

#### 🔸 If You Set a Breakpoint at `console.log(...)`:

      The call stack at the pause will show:
      three
      two
     one
     (anonymous)  ← global context


#### 🔸 Also: Manual Breakpoint in Code
 Example:
 ```
 function test() {
  debugger;  // Code pauses here
  console.log("Breakpoint here");
}
test();

```
When the browser hits `debugger;`, it **pauses** just like a manual breakpoint.

🧠 Summary:

|Term|Meaning|
|---|---|
|Breakpoint|Pause code at a specific line|
|debugger|Keyword to pause execution from code|
|Call Stack|Shows which functions were called in order|
|Use|To inspect variables, trace function calls, debug|


### ✅ Use of Arrows in JavaScript **Breakpoints** (Call Stack Debugging)

When you set a **breakpoint** and your code pauses in **Chrome DevTools**, you’ll see a **set of arrow buttons** at the top of the **Sources** tab.

These arrows let you **control the flow** of how you move through the code and the **call stack**.

#### 🔷 Arrow Buttons & Their Meaning:


|Icon|Action|Shortcut|Meaning|
|---|---|---|---|
|▶️ (Play)|**Resume script execution**|`F8`|Continue running code until next breakpoint or end.|
|**↓** (Down Arrow)|**Step into**|`F11`|Go **inside** the function on the current line.|
|**→** (Right Arrow)|**Step over**|`F10`|Run the line and **skip inside** functions.|
|**↑** (Up Arrow)|**Step out**|`Shift+F11`|Finish current function and return to the **caller**.|
|⏸ / ⚠️|**Pause on exceptions**|—|Automatically pause on errors/exceptions.|

#### 🧠 How to Use (Real Example):

```
function a() {
  b();
}
function b() {
  c();
}
function c() {
  console.log("Hello");
}
a();

```

- Put a **breakpoint** inside `c()`
- Pause runs
- You’ll see call stack: `c → b → a`
- Use **↑ (Step Out)** to go back up the stack one function at a time
- Use **↓ (Step Into)** to drill deeper into a function
## Js is Single Threaded:


### 🔷 What Does "Single-Threaded" Mean?

A **thread** is like a worker doing tasks one after another.

📌 In **single-threaded languages**, only **one task** runs at a time — in **one sequence**.

> JavaScript runs one operation at a time in a single call stack.

### 🔸 JS is Single-Threaded — Why?

- JavaScript was designed for **web browsers** to interact with users.
- It **executes code in the main thread** (called the **main execution thread**).
- No two functions run at the same time — they are queued and executed **sequentially**.

### 🔶 Example (JS is Single-Threaded):
```
console.log("Task 1");
setTimeout(() => {
  console.log("Task 2 (delayed)");
}, 1000);
console.log("Task 3");

```
Output:

Task 1
Task 3
Task 2 (delayed)

Even though `setTimeout()` is asynchronous, JavaScript does **not execute it in parallel** — it **waits until the main stack is clear**, then processes it via the **event loop**.

📌 That mean delayed work is possible by browser means when js call the setTimeout() function browser store that function still delay time is not completed after that browser return pass  the function  to the call stack and than work is performed. Browsers are capable to do the multi-threaded work because mostly browser written in the c++, java like languages and those languages are multi-threaded in nature. 
### ✅ Meaning of the Word: **Asynchronous**

### 🔷 Simple Definition:

**Asynchronous** means **"not happening at the same time"** — tasks are **started now** but **completed later**, **without waiting** for them to finish before moving on.

> In programming, **asynchronous** means a task runs **in the background**, and the program **doesn’t pause** for it — it continues running other code.

#### 🔷 In JavaScript:
```
console.log("Start");

setTimeout(() => {
  console.log("This runs later");
}, 2000);

console.log("End");

```
Output:
Start
End
This runs later

- JS starts `setTimeout`, but **doesn’t wait** — it moves to the next line.
- After 2 seconds, the delayed task **runs in the background** and then logs the message.

### 🔶 Opposite Term: **Synchronous**

- **Synchronous = step-by-step**, wait for one task to finish before the next.
- **Asynchronous = don’t wait**, let tasks finish in the background.
## Callback Hell:

### ✅ **Callback Hell in JavaScript**

#### 📌 **Definition:**

**Callback Hell** refers to a situation where callbacks are nested within callbacks **multiple levels deep**, making the code **hard to read, understand, and maintain**. It often happens in asynchronous operations like file handling, API calls, or database queries.

#### ⚠️ **Structure of Callback Hell:**
```
function1(function () {
    function2(function () {
        function3(function () {
            function4(function () {
                // and so on...
            });
        });
    });
});

```

#### ✅ **Example:**

Let’s simulate a **sequence of tasks** (like printing steps) using `setTimeout()`:
```
console.log("Start");

setTimeout(() => {
  console.log("Step 1");

  setTimeout(() => {
    console.log("Step 2");

    setTimeout(() => {
      console.log("Step 3");

      setTimeout(() => {
        console.log("Step 4");
      }, 1000);

    }, 1000);

  }, 1000);

}, 1000);

```
Output:

Start
Step 1
Step 2
Step 3
Step 4

✅ It works, but it's **nested** and gets **worse** as the number of tasks increases

### 🧠 **Why is Callback Hell bad?**

- ❌ Difficult to read and debug.
- ❌ Hard to maintain.
- ❌ Error handling becomes messy.

### ✅ **Solution to Callback Hell:**

1. **Named functions** (avoid inline anonymous nesting)
2. **Promises**
3. **`async` / `await`**


#### ✅ **Example:**

// code for change the color of the heading

```
let h1=document.querySelector("h1");

function changeColor(color,delay,nextColorChange){
 setTimeout(()=>{
 h1.style.color=color;
 if(nextColorChange) nextColorChange();
 },delay);
}

changeColor("red",1000,()=>{
  changeColor("orange",1000,()=>{
     changeColor("green",1000,()=>{
        changeColor("yellow",1000,()=>{
           changeColor("blue",1000);
         });
     });
     });
});


```

📌 here above nesting of callback is called the callback hell.
📌 this code is very difficult to understand.

## Promises:


### 📘 **Promises in JavaScript**

A **Promise** in JavaScript is an object that represents the **eventual completion (or failure)** of an **asynchronous operation**, and its resulting value.

### ✅ **Why Promises?**

Before promises, developers used **callback functions** which often led to **callback hell** (nested callbacks). Promises solve this problem by providing a cleaner, more manageable syntax.

####  🧠 **Syntax of a Promise**

```
let promise = new Promise(function(resolve, reject) {
  // async operation
});

```

#### 🧪 **Example: Basic Promise** // (chatGPT example)

```
let promise = new Promise(function(resolve, reject) {
  let success = true;

  if (success) {
    resolve("Operation successful!");
  } else {
    reject("Operation failed!");
  }
});

promise
  .then(function(result) {
    console.log(result); // if resolved
  })
  .catch(function(error) {
    console.log(error); // if rejected
  });

```

#### ⏲️ **Example: With `setTimeout`**

```
let fetchData = new Promise(function(resolve, reject) {
  setTimeout(() => {
    resolve("Data fetched!");
  }, 2000);
});

fetchData
  .then(data => console.log(data))      // after 2 sec: "Data fetched!"
  .catch(err => console.log(err));

```


### 🔄 **States of a Promise**

1. **Pending** – Initial state, neither fulfilled nor rejected.
2. **Fulfilled** – Operation completed successfully (calls `resolve()`).
3. **Rejected** – Operation failed (calls `reject()`).

### ✅ **1. `.then()` and `.catch()` Methods in Promises**:

### 🔹 `.then()`

- Used to handle the **success** of a Promise.
- Takes a **callback function** that runs when the Promise is **resolved**.

```
promise.then((result) => {
  // result is the value passed to resolve()
});

```
### 🔹 `.catch()`

- Used to handle **errors** (when the Promise is **rejected**).
- Takes a **callback function** that runs when the Promise is **rejected**.

```
promise.catch((error) => {
  // error is the value passed to reject()
});

```

#### 🔄 **Example with .then() and .catch()**

```
let promise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Task completed!");
  } else {
    reject("Task failed.");
  }
});

promise
  .then(result => console.log("Success:", result))  // if resolved
  .catch(error => console.log("Error:", error));    // if rejected

```

###  🔗 **2. Promise Chaining**

####  📌 **What is it?**

- Chaining means calling multiple `.then()` methods one after another.
- Each `.then()` returns a new Promise.
- The value returned from one `.then()` is passed to the next.

#### 🔄 **Chaining Example**

```
new Promise((resolve, reject) => {
  resolve(2);
})
.then((num) => {
  console.log(num);  // 2
  return num * 2;
})
.then((num) => {
  console.log(num);  // 4
  return num * 2;
})
.then((num) => {
  console.log(num);  // 8
});

```

### ⚠️ **Adding .catch() at the End**

- If any `.then()` throws an error or returns a rejected promise, `.catch()` will handle it.

```
new Promise((resolve, reject) => {
  resolve(10);
})
.then((num) => {
  return num / 2;
})
.then((num) => {
  throw new Error("Something went wrong"); // force error
})
.catch((err) => {
  console.log("Caught error:", err.message);
});

```

#### ✅ Summary Table:
|Method|Purpose|
|---|---|
|`.then()`|Runs on **resolve**, handles result|
|`.catch()`|Runs on **reject**, handles error|
|Chaining|Sequence of `.then()` calls|


####  🔄code of save to database example with the callback hell method:

```
function savetoDb(data,success,failure){

    let internetSpeed=Math.floor(Math.random()*10)+1;

    if(internetSpeed>4){

        success();

    }

    else{

        failure();

    }

}

  

savetoDb("apna college",()=>{

    console.log("data was successfully stored to the database.");

    savetoDb("manan patel",()=>{

        console.log("data saved 2nd time");

    },()=>{

        console.log("data is not saved second time");

    })

},()=>{

    console.log("failed to store the data");

});
```



#### 🔄  Promise method example with .then() and .catch() method of the promise object  and with the concept of the promise chaining

```
function savetoDb(data){  

    return new Promise((resolve,reject)=>{  
      let internetSpeed=Math.floor(Math.random()*10)+1;

      if(internetSpeed > 4){

        resolve("success: data was saved");

      }

      else{

         reject("failure: weak connection");

      }

    })

}

📌 // promise means sure that either work is fullfilled than resolve() calling or rejected than reject() calling.

savetoDb("apna college")

  .then(()=>{

    console.log("first data was successfully saved.")

    return savetoDb("manan patel");

  })

  .then(()=>{

    console.log("second data wass successfully saved.");

    return savetoDb("hello world");

  })

  .then(()=>{

    console.log("third data was successfully saved.");

  })

  .catch(()=>{

    console.log("promise was rejected.")

  })
```

### 🧪 compare both example and see the clear difference between their complexity.

#### 🔄This is the example of the color-Change promise refactoring the code of the callback hell.
```
let h1=document.querySelector("h1");

  

function changeColor(color,delay){

     return new Promise((resolve,reject)=>{

        setTimeout(()=>{

            h1.style.color=color;

            resolve();

        },delay);

     })

}

  

changeColor("green",1000)

    .then(()=>{

        console.log("1st color change");

        return changeColor("yellow",1000);

    })

    .then(()=>{

        console.log("2nd color change");

        return changeColor("pink",1000);

    })

    .then(()=>{

        console.log("3rd color change");

        return changeColor("blue",1000);

    })

    .then(()=>{

        console.log("4th color change");

    })

    .catch(()=>{

        console.log("something went wrong");

    })
```


## Async functions:

 
### 🔹 **`async` Functions and `await` Keyword in JavaScript**

#### 🔸 What is `async`?

- The `async` keyword is used **before a function** to make it return a **Promise**.
- Any value returned from an `async` function is **automatically wrapped in a Promise**.

#### 🔸 What is `await`?

- The `await` keyword is used **inside `async` functions** to **pause the execution** of the function until the **Promise is resolved**.
- It helps write **asynchronous code in a synchronous style**.

#### ✅ **Syntax**
```
async function myFunction() {
  let result = await someAsyncTask();
  console.log(result);
}

```

#### 🔸 Example without `async`/`await` (using Promises)
```
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

getData().then((data) => {
  console.log(data);  // Output after 2 sec: Data received
});

```

#### 🔸 Same Example using `async` and `await`
```
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

async function showData() {
  console.log("Fetching data...");
  let data = await getData();  // Waits for promise to resolve
  console.log(data);           // Output after 2 sec: Data received
}

showData();

```

### 🔍 Key Points

- `await` can **only be used inside `async` functions**.
- Code after `await` waits for the Promise to resolve.
- It avoids **callback hell** and makes code **clean and readable**.

### 🔹 **Async Arrow Functions in JavaScript**

You can make an **arrow function async** just like a regular function by adding the `async` keyword **before the parentheses**.

#### ✅ **Syntax**

```
const myFunc = async () => {
  // your async code here
  let result = await someAsyncTask();
  console.log(result);
};

```

### 🔹 `try...catch` in `async` Functions for Error Handling

When you use `await`, the code may throw an error **if the awaited Promise is rejected**.
To **safely handle those errors**, we use a `try...catch` block **inside the async function**.

#### ✅ **Syntax:**

```
async function myFunction() {
  try {
    let result = await someAsyncFunction();
    console.log(result);
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}
```

#### 🔸 **Example: Error Handling in Async Function**

```
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Failed to fetch data");
    }, 2000);
  });
}

const getData = async () => {
  try {
    const data = await fetchData(); // this will reject
    console.log("Data:", data);
  } catch (err) {
    console.error("Error caught:", err); // handled here
  }
};

getData();

```

🟡 **Output:**

Error caught: Failed to fetch data

### 🔍 Why Use `try...catch`?

- Without it, a rejected promise will throw an **unhandled error** and may **crash your app**.
- `try...catch` allows your app to **fail gracefully**.

### ✅ Summary

| Feature        | Purpose                                       |
| -------------- | --------------------------------------------- |
| `try` block    | Run code that may fail                        |
| `catch` block  | Handle errors if they happen                  |
| `await` inside | Waits for a promise and can throw if rejected |
| `throw` inside | Create custom errors if needed                |

### 🔸Example of the color-Change code by using the async function with the await keyword.


```
  

let h1=document.querySelector("h1");

  

function changeColor(color){

   return new Promise((resolve,reject)=>{

      setTimeout(()=>{

         h1.style.color=color;

         console.log(`${color} is changed successfully.`);

         resolve();

      },1000);

   });

}

  
  

async function demo(){

   try{

      await changeColor("red");

      await changeColor("blue");

      await changeColor("green");

      await changeColor("yellow");

      await changeColor("orange");

   }

   catch(err){

       console.log("something went wrong");

   }

}

  

demo();
```


### 🔹 **`throw` Keyword in JavaScript**

#### ✅ **Purpose:**

The `throw` keyword is used to **manually create (or throw) an error** in JavaScript.

#### 🔸 **Syntax:**
```
throw expression;

```

#### 🔸 **Common Use with `try...catch`:**
```
try {
  let age = -5;
  if (age < 0) {
    throw "Age cannot be negative";
  }
  console.log("Age is valid");
} catch (err) {
  console.error("Error:", err);
}

```

🟡 **Output:**

```
Error: Age cannot be negative

```

## API:

### 🔹 What is an API?

**API (Application Programming Interface)** is a set of rules and protocols that allows different software applications to communicate with each other.

> 🔸 In web development, **Web APIs** allow the frontend (browser) to communicate with a backend server or external services.

###  🔹 Types of Web APIs

|Type|Description|
|---|---|
|**REST API**|Most popular. Uses HTTP methods (GET, POST, PUT, DELETE). Based on resources (data).|
|**SOAP API**|Uses XML and strict rules. Mostly used in enterprise systems.|
|**GraphQL API**|Facebook-developed. Client can request specific data.|
|**WebSocket API**|For real-time communication (e.g., chat apps, live updates).|
|**Browser APIs**|Built into browsers (e.g., `fetch`, `localStorage`, `Geolocation API`).|

#### 🔹 HTTP Methods in REST API

|Method|Purpose|
|---|---|
|`GET`|Read data from server|
|`POST`|Send/submit data to server|
|`PUT`|Update existing data on server|
|`DELETE`|Delete data from server|

### 🔹 Common REST API Structure

A REST API works with:

- **Endpoints**: URLs like `/api/users`
- **Request Methods**: GET, POST, etc.
- **Request Headers & Body**: Extra info or data
- **Response**: Server's reply (usually JSON)


#### 🔹 Key Concepts

| Term               | Explanation                                                         |
| ------------------ | ------------------------------------------------------------------- |
| **Endpoint**       | Specific URL where the API listens (`/users`, `/products`)          |
| **JSON**           | Common format for sending/receiving data                            |
| **Status Codes**   | HTTP response codes (e.g., 200 OK, 404 Not Found, 500 Server Error) |
| **Authentication** | APIs often need tokens or keys to verify the user                   |




#### 🔸Some example of API:

* https://catfact.ninja/fact (sends random cat facts)
* https://www.boredapi.com/api/activity  (sends an activity to do when bored)
* https://dog.ceo/api/breeds/image/random (sends cute dog pictures)

### 🔹 What is JSON?

**JSON** stands for **JavaScript Object Notation**.  
It is a lightweight **data format** used to store and exchange data between a server and a client (web browser).

> ✅ It's easy for humans to read and write  
> ✅ It's easy for machines to parse and generate

###  🔹 Why is JSON Used?

- To send data between **frontend and backend**
- To store structured data (like user info, products, etc.)
- Commonly used in **APIs** and **config files**

#### 🔹 JSON Syntax Rules
|Rule|Example|
|---|---|
|Data is in **key-value pairs**|`"name": "John"`|
|Keys are always **strings**|`"age"` is a key|
|Values can be|String, Number, Boolean, Array, Object, `null`|
|Must use **double quotes** (`"`)|`'name'` ❌, `"name"` ✅|
|Commas between key-value pairs|Yes, except after the last one|
#### 🔹 JSON Example

```
{
  "name": "Alice",
  "age": 25,
  "isStudent": false,
  "skills": ["HTML", "CSS", "JavaScript"],
  "address": {
    "city": "Mumbai",
    "zip": "400001"
  }
}

```

#### 🔹 JSON Data Types

|Type|Example|
|---|---|
|String|`"Hello"`|
|Number|`100`, `3.14`|
|Boolean|`true`, `false`|
|Array|`["apple", "banana"]`|
|Object|`{"x": 10, "y": 20}`|
|Null|`null`|

#### 🔹 JSON vs JavaScript Object

|Feature|JSON|JavaScript Object|
|---|---|---|
|Quotes|Only double quotes `"`|Single or double quotes|
|Functions|❌ Not allowed|✅ Allowed|
|Comments|❌ Not allowed|✅ Allowed|
|Usage|For data exchange|For in-memory use|

### 🔹 Converting JSON in JavaScript

####  ✅When API send the response in the form of the JSON than this data is in the from of the **String** .  



#### 1. Convert **JSON → JavaScript**
###  🔹 1. `JSON.parse()`

> **Used to convert a JSON string → JavaScript object**

```
const jsonStr = '{"name":"John","age":30}';
const obj = JSON.parse(jsonStr);
console.log(obj.name); // John

```

#### 2. Convert **JavaScript → JSON**


###  🔹 2. `JSON.stringify()`

> **Used to convert a JavaScript object → JSON string**

```
const obj = { name: "John", age: 30 };
const jsonStr = JSON.stringify(obj);
console.log(jsonStr); // '{"name":"John","age":30}'


```



---


### ✅API testing tool hopscotch

### 🔹 What is Hoppscotch?

**Hoppscotch** is a free, fast, open-source **API testing tool** (alternative to Postman).

> ✅ Lightweight and web-based  
> ✅ Helps developers test REST, GraphQL, WebSocket, and more  
> ✅ No need to install – just use in the browser

**Website:** [https://hoppscotch.io](https://hoppscotch.io)

#### 🔹 How to Use Hoppscotch for REST API

### 1. **Open Hoppscotch**

Go to: [https://hoppscotch.io](https://hoppscotch.io)

### 2. **Enter the API URL**

Example:
```
https://jsonplaceholder.typicode.com/posts/1

```
### 3. **Choose HTTP Method**

GET / POST / PUT / DELETE

### 4. **Add Headers or Body (Optional)**

For POST or PUT, add JSON body:
```
{
  "title": "New Post",
  "body": "Hello World",
  "userId": 1
}

```

### 5. **Click Send**

- You’ll see the response below: JSON data, status code, and headers.


### 🔹 What is AJAX?

**AJAX** stands for **Asynchronous JavaScript and XML**.  
It is a **technique** used to send and receive data from a **server** without reloading the entire webpage.

> ✅ AJAX helps to make web pages **faster, dynamic, and interactive**.

==**It's simple meaning is that get the data from the JSON or send the api call all this work is do asynchronously.**==




### 🔹 What Are HTTP Verbs?

**HTTP verbs** define the **type of action** a client (like browser or API client) wants to perform on a resource (like data or file) on a server.

> ✅ They are used in **REST APIs**, **AJAX**, and general **web communication**.

#### 🔹 List of Common HTTP Verbs

|Verb|Purpose|Typical Use|
|---|---|---|
|`GET`|Read/retrieve data|View data (e.g., get user details)|
|`POST`|Create new resource|Create a new user, send form data|
|`PUT`|Update/replace existing resource|Update user profile completely|
|`PATCH`|Partially update a resource|Update only user email or name|
|`DELETE`|Delete/remove a resource|Delete a blog post or record|
|`OPTIONS`|Check what methods are supported|Used in CORS requests|
|`HEAD`|Same as GET, but without body|For checking resource info (headers only)|


### 🔹 What Are Status Codes?

HTTP **status codes** are 3-digit numbers returned by the **server** to indicate the result of an API request.

> ✅ They help you understand **what happened** — success, error, or something else.

#### 🔹 Categories of Status Codes
|Code Range|Category|Meaning|
|---|---|---|
|1xx|Informational|Request received, processing|
|2xx|Success|Request successful|
|3xx|Redirection|More steps needed|
|4xx|Client Error|Request is incorrect (user's fault)|
|5xx|Server Error|Server failed to handle request|

#### 🔹 Common Status Codes Explained

✅ **1xx – Informational**

|Code|Meaning|Use in API|
|---|---|---|
|100|Continue|Rare|
|101|Switching Protocols|Rare|

✅ **2xx – Success**

|Code|Meaning|Description|
|---|---|---|
|200|OK|Request succeeded; response has data|
|201|Created|New resource successfully created|
|202|Accepted|Request received but processing later|
|204|No Content|Request successful, but no response body|
🚫 **3xx – Redirection**

|Code|Meaning|Description|
|---|---|---|
|301|Moved Permanently|URL has changed permanently|
|302|Found / Moved Temporarily|Temporary redirect|
|304|Not Modified|Use cached version (no need to fetch again)|
❌ **4xx – Client Errors**

|Code|Meaning|Description|
|---|---|---|
|400|Bad Request|Invalid input or parameters|
|401|Unauthorized|Missing/invalid authentication|
|403|Forbidden|Authenticated but access is denied|
|404|Not Found|Resource not found (wrong URL)|
|405|Method Not Allowed|HTTP method not supported for endpoint|
|409|Conflict|Data conflict (e.g., duplicate)|
|422|Unprocessable Entity|Data format is valid, but semantically wrong|
❌ **5xx – Server Errors**

|Code|Meaning|Description|
|---|---|---|
|500|Internal Server Error|Something broke on the server|
|502|Bad Gateway|Invalid response from another server|
|503|Service Unavailable|Server is down or overloaded|
|504|Gateway Timeout|Server took too long to respond|

#### 🔹 Summary Table
| Code | Category     | Meaning               |
| ---- | ------------ | --------------------- |
| 200  | Success      | OK                    |
| 201  | Success      | Created               |
| 204  | Success      | No Content            |
| 400  | Client Error | Bad Request           |
| 401  | Client Error | Unauthorized          |
| 403  | Client Error | Forbidden             |
| 404  | Client Error | Not Found             |
| 500  | Server Error | Internal Server Error |
| 503  | Server Error | Service Unavailable   |

### ✅ add information in the URL

To **add information in the URL**, you typically use **query parameters** or **path parameters** depending on the use case.

### ✅ **1. Using Query Parameters**

Used to send data in key-value pairs in the URL after a `?`.

🔹 Syntax:
```
https://example.com/page?key1=value1&key2=value2

```

🔹 Example:
```
https://example.com/products?category=shoes&sort=price_asc

```

### ✅ **2. Using Path Parameters**

Used to insert data directly in the URL path.

🔹 Syntax:
```
https://example.com/resource/value

```

🔹 Example:
```
https://example.com/users/12345/orders

```




#### 🔷 Add an API Route with `id`

- Used to pass dynamic values directly in the URL.
- Declared with `:` (colon).
- Example route:
```
/users/:id

```

URL when called:

```
/users/101

```

In Express.js (Node.js backend):

```
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`User ID is ${userId}`);
});

```



### 🔷 What Are Routes in an API?

**Routes** define the **URLs** your API responds to, and they map to specific actions or logic in your backend.

For example, in a REST API for users:

|Route|Method|Purpose|
|---|---|---|
|`/users`|GET|Get all users|
|`/users/:id`|GET|Get user by ID|
|`/users`|POST|Add a new user|
|`/users/:id`|PUT|Update user by ID|
|`/users/:id`|DELETE|Delete user by ID|

### ✅ Key Difference from Others:

- **Path parameters** → part of the **URL path** (e.g. `/users/:id`) → in `req.params`.
- **Query parameters** → after `?` in the URL (e.g. `/users?id=45`) → in `req.query`.
- **Body parameters** → inside the request body (e.g. form or JSON data in POST) → in `req.body`.

| Feature                | `req.params` (Path Params)                          | `req.query` (Query Params)                              | `req.body` (Body Params)                                                      |
| ---------------------- | --------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Where in URL**       | Part of the **path**                                | After `?` in the URL                                    | Not in URL → inside **request body**                                          |
| **Route definition**   | `/users/:id`                                        | `/users?id=45&name=manan`                               | `POST /users` with JSON or form data                                          |
| **How to access**      | `req.params.id`                                     | `req.query.id`                                          | `req.body.id`                                                                 |
| **Data type**          | Always **string** (from URL)                        | Always **string** (from URL)                            | Can be object, array, string, number, etc. (depends on client input & parser) |
| **Common use case**    | Identifying a specific resource (e.g. `/users/101`) | Filtering, sorting, pagination (e.g. `/users?page=2`)   | Sending data to create/update (e.g. new user info in `POST`)                  |
| **Example URL / Body** | `/users/101` → `{ id: "101" }`                      | `/users?page=2&sort=asc` → `{ page: "2", sort: "asc" }` | `{ "name": "Manan", "age": 22 }` in request body                              |
###  🔷 What Are HTTP Headers?

**HTTP headers** are key-value pairs sent in HTTP requests and responses that **provide additional context or control**.

They are not visible in the URL, but they travel **behind the scenes** in the request.

#### 🔹 Why Use Headers to Add Info (Instead of URL)?
|Use Case|Prefer Headers Over URL?|
|---|---|
|Authentication info (e.g., token)|✅ Yes, for security|
|Content type (JSON, XML)|✅ Yes|
|Caching and client info|✅ Yes|
|Filtering/sorting|❌ Use query parameters|
|Identifying resources|❌ Use path parameters|

###  🔷 What is the `Accept` Header?

The **`Accept` header** tells the **server** what **media type (format)** the **client (browser or app)** wants in the **response**.
### ✅ Syntax:

```
Accept: <media-type>

```


#### ✅ Common Media Types:

|Media Type|Meaning|
|---|---|
|`application/json`|JSON data|
|`text/html`|HTML web page|
|`application/xml`|XML data|
|`text/plain`|Plain text|
|`*/*`|Any type is acceptable|


### 🔷Send Api request through the code:

### ✅ Concept of `fetch()` in JavaScript

The `fetch()` function is used to make **HTTP requests** (like GET, POST, etc.) to servers and APIs. It returns a **Promise** that resolves to the **Response** object.

#### 🔧 Basic Syntax:

```
fetch(url, options)

```

- `url`: the API endpoint (string).
- `options`: an optional object to configure the request (method, headers, body, etc.).

#### 🔁 Example: GET Request

```
fetch(url)
  .then((res) => {
    console.log(res); // ✅ This will be a Response object, not undefined
    return res.json();
  })
  .then((data) => {
    console.log(data); // ✅ This is your JSON data
  });

```

#### 🔁 Example: GET Request (Another Example)

```
fetch("https://catfact.ninja/fact")
  .then(res => res.json())   // converts response to JSON
  .then(data => console.log(data))  // logs the data
  .catch(err => console.log(err));  // handles errors

```


#### 🔁 Example: GET Request (Another Example)
```
let url="https://catfact.ninja/fact";

  

fetch(url)

.then((res)=>{

    console.log(res);

    return res.json(); // return the promise

})

.then((data)=>{

        console.log(data);

    })

.catch((err)=>{

    console.log(err);

})
```


### 📌 Notes:

- `fetch()` is **asynchronous** and returns a **Promise**.
- `.then(res => res.json())` is required to parse the body as JSON.
- `.catch()` is used to handle any errors (like network issues).
- Default request method is `GET`.

#### 🧰 Example: POST Request

```
fetch("https://example.com/api", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ name: "Manan" })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));

```


#### 🔁 Example: Using fetch with async-await

```
let url="https://catfact.ninja/fact";

  

async function getFacts(){

 try{

       let res=await fetch(url);  // return the response object if resolve

    let data=await res.json();

    console.log(data);

 } catch(e){

    console.log("error-",e);

 }

}

  

getFacts()

.then(()=>{

    console.log("async function completely working.");

})

.catch((err)=>{

    console.log(err);

})
```


## ✅ What is **Axios**?

**Axios** is a **JavaScript library** used to make **HTTP/HTTPS requests** (like GET, POST, etc.) from the browser or Node.js.

It returns a **Promise** and works like `fetch()` but with **more features** and **simpler syntax**.

#### 📦 CDN Link for Axios

You can use Axios directly in your HTML file using a CDN (Content Delivery Network):

```
<!-- Axios CDN -->
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

```

### 🌐 How to Use Axios (HTTPS Request Example)
 
 Suppose you want to fetch a cat fact from `https://catfact.ninja/fact`

### ✅ Axios GET Example:

```
<!DOCTYPE html>
<html>
<head>
  <title>Axios Example</title>
  <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
</head>
<body>
  <h1>Check console for output</h1>
  <script>
    let url = "https://catfact.ninja/fact";

    axios.get(url)
      .then(response => {
        console.log("Data:", response.data);
      })
      .catch(error => {
        console.log("Error:", error);
      });
  </script>
</body>
</html>

```

#### 🔁 Axios vs Fetch

|Feature|Axios|Fetch|
|---|---|---|
|Simpler syntax|✅ Yes|❌ Needs `.json()` manually|
|Error handling|✅ Built-in for non-200 responses|❌ You must handle it|
|Request cancel|✅ Yes (CancelToken)|❌ No built-in way|
|Default JSON|✅ Auto parse|❌ Manual|
|Upload/Download progress|✅ Yes|❌ Limited|

#### 🔁Example: call the API through the js code and merge it with the html code to apply the eventListner on the button press (cat fact api operation).

```
  

let url="https://catfact.ninja/fact";

  

let btn=document.querySelector("button");

let fact=document.querySelector("#fact");

  

        btn.addEventListener("click",async ()=>{

            let res=await getFacts();

            fact.innerHTML=res;

            let br=document.createElement("br");

            fact.append(br);

            fact.append("please give your feedback");

        });

  

async function getFacts(){

    try{

        let res=await axios.get(url);

         console.log(res);

         return res.data.fact;

    }

    catch(e){

          console.log("ERROR- ",e);

          return "something went wrong";

    }

}
```

#### 🔁Example: call the API through the js code and merge it with the html code to apply the eventListner on the button press (dog image api operation).

```
let url="https://dog.ceo/api/breeds/image/random";

  

 let btn=document.querySelector("button");

 let img=document.querySelector("img");

 let br=document.createElement("br");

 btn.insertAdjacentElement("afterend",br);

 btn.style.marginBottom="10px";

btn.addEventListener("click",async()=>{

       let res=await dogImg();

       img.setAttribute("src",res);

})

  

async function dogImg(){

    try{

          let res= await axios.get(url);

          return  res.data.message;

    }catch(err){

        console.log("something went wrong",err);

        return "something went wrong";

    }

}
```

### ✅ sending headers with API request

When sending an API request, **headers** are used to provide **extra information to the server**, such as the format of the data being sent or received, authentication tokens, etc.

#### 🔸 In JavaScript (Using `fetch()`):

```
fetch("https://api.example.com/data", {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY",
    "Accept": "application/json"
  }
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error("Error:", err));

```

#### 🔸 In JavaScript (Using `axios`):

```
axios.get("https://api.example.com/data", {
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  }
})
.then(res => console.log(res.data))
.catch(err => console.error(err));

```

#### 🔸 In JavaScript (Using `axios`):
```
let url="https://icanhazdadjoke.com/";

  
  

async function dadJok(){

    try{

        const config={headers:{accept:"application/json"}};

        let res=await axios.get(url,config);

        console.log(res.data.joke);

    }

    catch(err){

        console.log("something went wrong",err);

    }

}
```


### ✅Activity Using query string (code for do something with the query string with the university API.): 

```
let url="http://universities.hipolabs.com/search?country=";

  
  

let btn1=document.querySelector("#countryBtn");

btn1.addEventListener("click",async ()=>{

    let res=await lstUniCntry();

    show1(res);

  

})

  

function show1(Arr){

    let lstUni=document.querySelector(".country");

    lstUni.innerText="";

        for(let uni of Arr){

        let li=document.createElement("li");

        li.innerText=uni.name;

        lstUni.append(li);

    }

}

  

async function lstUniCntry(){

    try{

         let country=document.querySelector("#country").value;

         let res=await axios.get(url+country);

         console.log(res.data);

         return res.data;

    }catch(err){

        console.log("something went wrong");

        return "";

    }

}

  
  
  
  

let btn2=document.querySelector("#stateBtn");

btn2.addEventListener("click",async ()=>{

    Unis=await filterUni();

    show2(Unis);

})

  

function show2(Arr){

     let lstUni=document.querySelector(".state");

    lstUni.innerText="";

        for(let uni of Arr){

        let li=document.createElement("li");

        li.innerText=uni.name;

        lstUni.append(li);

    }  

    let h2=document.querySelector("#forState");

    h2.innerText="Filtered University According to Selected country and state";

}

  
  
  

async function filterUni(){

    let Arr=await lstUniState();

    let state=document.querySelector("#state").value;

     let Uni=Arr.filter(uni=>uni["state-province"]===state); // using filter method.

     // for(let state of res.data){                // using the looping basic concept.

        //  if(state["state-province"]===state){

        //            Uni.push(state);

        // }

        //}

        return Uni;

}

  
  

async function lstUniState(){

    try{

        let country=document.querySelector("#country").value;

        //let res=await axios.get(`${url}${country}&state-province=${state}`);

        // this is not use because in the API they not filter the state-province as the query-string .

        //means API quesry string me State-province name ka koi parameter set nai kiya hai API ke server side so sidhe hu use nai use kar sakete hame filter karan padega use.

  
  

        let res=await axios.get(url+country);

        return res.data;

    }

    catch(err){

          console.log("something went wrong");

          return "data not Found";

    }

}
```


