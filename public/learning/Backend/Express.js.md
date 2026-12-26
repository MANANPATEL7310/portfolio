
## Library v/s Framework

### 👉Library:

##### A library is a collection of pre-written code that can be used to preform specific tasks.

e.x:  axios

### 👉Framework:

##### A framework is a set of pre-written code that provides a structure for developing software applications.

e.x: express

## Express:

##### 👉 A Node.js web application framework that helps us to make web applications.
##### It is used for server side programming.

#### Mainly 4 type of use of the Express.js:

1. listen for incoming request.
2. parse.
3. match response with routes.
4. response.

### For start the Express code :

1. make the directory.
2. inside the directory first initialize the package.json => npm init -y
3. and than install the express package from the npm by using the =>  **npm i express**
4.  After that make the index.js file where we write the express code and most important thing is that index.js file is act as a server. 

---
### ✅ 1. **What is `express` in Node.js?**

- `express` is a **framework** built on top of Node.js.
- It simplifies the process of building **web servers and APIs**.

### ✅ 2. **What does `require('express')` do?**

```
const express = require('express');
```

- This line **imports** the Express module from `node_modules`.
- Now you can use all the functions Express provides.

### ✅ 3. **Why do we use `app = express()`?**

```
const app = express();

```

- `express()` is a **function call**.
- It **creates an Express application instance** (called `app` here).
- This `app` is like your **main server object**.  
    You use it to define routes, middleware, start the server, etc.

### ✅ 4. **Full Example:**
```
const express = require('express');  // Step 1: Import
const app = express();               // Step 2: Create app instance

// Step 3: Define route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// Step 4: Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

```

---

##### 👉 we execute the express as the function and than it return some values which we store in the app (by conventional) named variable.
👉 App is the object which is help us to built the sever side web applications. we can see the app object's property and methods by using the  => console.dir(app); 

---

### ✅ What is `app.listen()`?

- It **starts the server** and makes it **listen** for incoming HTTP requests on a **specific port**.
- It is the **final step** in setting up an Express app.

#### ✅ Syntax of `app.listen()`
```
app.listen(port, [hostname], [backlog], [callback])

```

| Argument   | Type     | Description                                               |
| ---------- | -------- | --------------------------------------------------------- |
| `port`     | number   | Port number to listen on (e.g. 3000) – **required**       |
| `hostname` | string   | (Optional) Hostname (e.g. `'localhost'` or `'127.0.0.1'`) |
| `backlog`  | number   | (Optional) Max number of queued connections               |
| `callback` | function | (Optional) Function to run once the server starts         |

#### ✅ Simple Example:
```
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to Express!');
});

// Start the server on port 3000
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

```

🔁 `callback` function is optional but useful to confirm the server has started.

##### *Ports are the logical endpoints of a network connection that is used to exchange information between a web server and a web client.*
E.X: ports like 3000 or 8080 are port which are allocated to create the our own custom  servers. 

#### 🔁 Summary
|Part|Meaning|
|---|---|
|`port`|Required. Port number to listen on|
|`hostname`|Optional. Defaults to `'0.0.0.0'` (all IPs)|
|`callback`|Optional. Function runs after server starts|

##### 👉 For start the server we simple run the index.js file by using the *'node index.js'* as usual which we done already.... and than if we want to stop the server than we can press the *'ctrl+c'*.


##### 👉 Now if we  want to send the request to the server than we open the chrome and we type in the url : *'localhost:3000'* that means we send the request that particular sever which is exist in our own local system.(own laptop)  And Most important thing is that whenever you send the request than confirm that in the terminal server is already started by using the run the index.js file..... 

#### ✅ Simple Example:

```
const express=require("express");

const app=express();

  

let port=3000    //also use : 8080

  

app.listen(port,()=>{

    console.log("app is listening now!");

})
```



## Handling requests:

### 🔹 What is `app.use()`?

use() method which is the method of the app object , it is use for every type of request like GET , POST request etc.. listen it and than execute the inner call back for any type of the api request which is come for the server.

#### ✅ Simple Example:
```
const express=require("express");

const app=express();

  

let port=3000//8080

  

app.listen(port,()=>{

    console.log("app is listening now!");

})

  

app.use((req,res)=>{

    console.log("requiest is received.")

})
```

### 🔸 Meaning of `req` and `res`:

- `req`: The **request object**, contains details about the HTTP request.
    - Examples: `req.url`, `req.method`, `req.body`, `req.params`, etc.
- `res`: The **response object**, used to send back a response.
    - Examples: `res.send()`, `res.json()`, `res.status()`, etc.

- `app.use()` is a method to **register middleware** functions.
- Middleware are functions that have access to:
    
    - `req` (request object),
    - `res` (response object), and
    - `next()` function.

📌 **Middleware** runs **before the final route handler** and can be used for:

- Logging
- Authentication
- Parsing request bodies
- Serving static files, etc.

### 👉For Hopscotch we want to send the localhost url in the hopscotch than this is not directly possible for that we should install the chrome extansion which is simply find by searching like "hopscotch error" in github through chrome than we easily find the solution.


## Sending Response:

#### 👉 when we send the http request to the server than it is in the form of the string but Express.js is convert it into the object. That mean Express.js is doing the work of parsing of the request.

#### 👉 so we have total two objects which are we pass in the function call which are: 
##### 1. request object
##### 2. response object

```
const express=require("express");

const app=express();

  

let port=3000//8080

  

app.listen(port,()=>{

    console.log("app is listening now!");

})

  

app.use((req,res)=>{
    console.log(req);
    console.log("requiest is received.")

})
```

In this above code it print the whole request object with their properties and methods  when we send the any type of request to the server.


###  ✅res.send():

The `res.send()` method in Express.js is used to **send a response back to the client**. It can be used in **any type of request (GET, POST, PUT, DELETE, etc.)** and can send **any type of data** — string, object, array, number, or even a Buffer.

#### 🔧 Syntax:
```
res.send(body)

```

`body`: the content you want to send (string, number, object, array, etc.)

#### ✅ Use of `res.send()` in Different Requests

##### 1. 📥 GET Request Example

```
app.get('/hello', (req, res) => {
  res.send('Hello from server!');
});

```
✔️ When you visit `/hello`, the server responds with `"Hello from server!"`.

---
##### 2. 📨 POST Request Example

```
app.post('/data', (req, res) => {
  res.send('Data received via POST');
});

```
✔️ When a client sends data via `POST`, this sends a confirmation back.

---
##### 3. 🛠 PUT Request Example
```
app.put('/update', (req, res) => {
  res.send('Data updated!');
});

```
✔️ Sends a response after handling an update.

---
4. ❌ DELETE Request Example

```
app.delete('/delete', (req, res) => {
  res.send('Data deleted!');
});

```

✔️ Confirms deletion of data.

---
### 📦 Sending Different Data Types

#### ✅ 1. Sending String

```
res.send("This is a plain text response");

```

#### ✅ 2. Sending JSON Object
```
res.send({ name: "Manan", age: 22 });

```
Same as `res.json()` in most cases.

#### ✅ 3. Sending Array
```
res.send([1, 2, 3, 4]);

```

#### ✅ 4. Sending Number
```
res.send(404);

```

#### ✅ 5. Sending HTML
```
res.send('<h1>Hello HTML</h1>');

```

### ⚠️ Notes:

- `res.send()` **automatically sets the `Content-Type`** based on the data type.
- It also ends the response, meaning **no more `res.send()` or `res.json()`** should follow it.
---

### 🔄 `res.send()` vs `res.json()` in Express

Both methods are used to **send a response to the client**, but there are key differences:

#### ✅ 1. `res.send()`

- Can send **any data type**: string, object, array, number, Buffer, etc.
- Automatically sets the **Content-Type** based on the value.
- If you pass an object, Express will **convert it to JSON** automatically.
```
res.send("Hello");       // Content-Type: text/html
res.send({a: 1});        // Content-Type: application/json
res.send([1, 2, 3]);     // Content-Type: application/json
res.send(404);           // Content-Type: text/html

```

#### ✅ 2. `res.json()`

- Specifically meant to send **JSON data only**.
- Automatically sets `Content-Type: application/json`
- Automatically does `JSON.stringify()` for you.
- Always used when you want to return data to an API client.
```
res.json({a: 1});     // Sends JSON: {"a": 1}
res.json([1, 2, 3]);  // Sends JSON array: [1, 2, 3]

```

🔍 What's the difference in practice?
```
// These two are almost the same:
res.send({name: "Manan"});
res.json({name: "Manan"});

```

But:
```
res.send("Hello"); // OK
res.json("Hello"); // Also OK (wrapped in quotes as JSON string)

```

## Routing:

### ✅ **Routing in API (with Express.js example)**

**Routing** in an API means **defining the paths (endpoints)** that respond to specific HTTP requests (like `GET`, `POST`, etc.). It helps in **handling different URLs and methods** for client-server communication.

### 🔧 Basic Routing Example (Using Express.js)
```
const express = require('express');
const app = express();

// GET request
app.get('/users', (req, res) => {
  res.send('Get all users');
});

// POST request
app.post('/users', (req, res) => {
  res.send('Create a new user');
});

// PUT request
app.put('/users/:id', (req, res) => {
  res.send(`Update user with ID ${req.params.id}`);
});

// DELETE request
app.delete('/users/:id', (req, res) => {
  res.send(`Delete user with ID ${req.params.id}`);
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});

```

#### ✅ **Basic Routing Example: `/home` and `/search`**

```
const express = require('express');
const app = express();
const port = 3000;

// Route for Home
app.get('/home', (req, res) => {
  res.send('Welcome to the Home Page');
});
// or we implement the home by using the "/"
// Home route using "/"

//app.get('/', (req, res) => {
//res.send('This is the Home Page');
//});


// Route for Search
app.get('/search', (req, res) => {
  const query = req.query.q; // e.g., /search?q=book
  res.send(`You searched for: ${query}`);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

```

##### 🧪 How to Test It
|URL|Response|
|---|---|
|`http://localhost:3000/home`|`Welcome to the Home Page`|
|`http://localhost:3000/search?q=book`|`You searched for: book`|

##### 🔑 Summary:
| Route     | Used for       |
| --------- | -------------- |
| `/`       | Home/root page |
| `/search` | Search page    |
```
app.get("*",(req,res)=>{

    res.send("page not found or something went wrong.")

})
```

// in another file this is not running than it means by default version of the express if "5.1.0" which is not stable and it is the beta version so we need to use the stable version which is the "4.18.2" and than run the code it work perfectly.

==✅ generally in the website server have some specific routes which are significant for their website but when suppose user search for another different route which doesn't make any sense than this * is use for that type of the request handling.== ==that mean if we not define this then server give the page not found error(404 error) but when we declare this after that server not return the error instead of that it return the response which we write in the function callback.==


## Nodemon:

#### ✅To automatically restart server with code changes.

##### Mostly we install it globally.by using this:
npm i -g nodemon

##### 🔸 and now for run the code we write in the terminal instead of node index.js.:  
##### nodemon index.js 


## Path Parameters:


In **Express.js**, a **path parameter** (also called a _route parameter_) is a variable part of the URL that you define in the route path. It allows you to capture values from the URL and use them in your logic (e.g., get user by ID).

#### 🔸 Syntax:
```
app.get('/users/:userId', (req, res) => {
    const userId = req.params.userId; // accessing path parameter
    res.send(`User ID is ${userId}`);
});

```
### 🧠 Key Points:

- `:` is used to define a path parameter (e.g., `:userId`)
- `req.params` is an object containing key-value pairs of path parameters
- Multiple parameters are allowed (e.g., `/users/:userId/posts/:postId`)

#### ✅Example:

```
app.get("/ig/:username/:id",(req,res)=>{
  let {username,id}=req.params;
  res.send(`this account belongs to @${username}`);
})
```

#### 🔸req.params= object containing key-value pairs of the path parameter.

## Query strings:

### 📌 **Query Strings in Express.js (Node.js) – Explained with Example**

#### ✅ **What is a Query String?**

A **query string** is the part of the URL that comes after the **`?`** symbol and provides extra data to the server.

**Syntax:**
```
http://example.com/search?name=manan&age=20

```
- `?name=manan&age=20` is the **query string**.
- `name=manan` and `age=20` are **key-value pairs**.

### ✅ **How to Access Query Strings in Express?**

You use `req.query` to access query parameters.

🔧 **Example: Express.js Server Handling Query String**
```
const express = require("express");
const app = express();

app.get("/search", (req, res) => {
   // const name = req.query.name;
   // const age = req.query.age;
      let {name,age}=req.query;


    res.send(`Hello ${name}, you are ${age} years old.`);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

```

🌐 **Client Request (Browser/URL):**

```
http://localhost:3000/search?name=manan&age=20

```

💡 **Server Response:**

```
Hello manan, you are 20 years old.

```

### 🔍 **req.query Returns an Object:**

If you log `req.query`, it will show:
```
{ name: 'manan', age: '20' }

```
