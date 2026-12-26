## 🔸EJS=Embedded JavaScript templates

##### EJS is a simple templating language that lets you generate HTML markup with plain javaScript.
###### It mean we create the HTML template  in which we can write the javaScript logic. 

### 🔸start the EJS in code:

1. first make the directory of name like:  EJSDIR.
2. after that initialize the package.json in the EJSDIR with default values by using the: npm init -y
3. in the terminal then install the express: npm i express.
4. after that also install the ejs : npm i ejs.
5. And at the last create the index.js named javaScript file.

#####  📌 we don't want to require the ejs like we require the express in the code because express already require the ejs inside it so we don't need to require it separetly.

```
app.set("view engine","ejs");
```
##### Here set is the method of the app which is set something in our code.  and also here "view" word meaning that  templates.
 and "view engine" means package which is use for rendering something and it is the "ejs".

---
## Concept of `app.set("view engine", "ejs")` in Express

When you build a web application using **Express.js**, you can render dynamic HTML pages using a **templating engine** like **EJS (Embedded JavaScript)**.

#### 🔹 What does `app.set("view engine", "ejs")` do?

This line tells **Express** that you want to use **EJS** as your **template engine**.  
It allows you to use `.ejs` files inside a `views` folder to dynamically generate HTML.

### ✅ Basic Example of `app.set("view engine", "ejs")`

#### 📁 Folder Structure:
```
project/
│
├── views/
│   └── home.ejs
│
├── app.js
└── package.json

```

#### 📄 `app.js`:
```
const express = require("express");
const app = express();

// Set EJS as the view engine
app.set("view engine", "ejs");

// Route
app.get("/", (req, res) => {
    res.render("home", { name: "Manan" });
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});

```

#### 📄 `views/home.ejs`:
```
<!DOCTYPE html>
<html>
<head>
    <title>Home Page</title>
</head>
<body>
    <h1>Welcome, <%= name %>!</h1>
</body>
</html>

```

### 🔍 What happens:

- `res.render("home", { name: "Manan" })` renders the `home.ejs` file.
- Inside the `.ejs` file, `<%= name %>` dynamically inserts `"Manan"` into the HTML.
- Output in browser:

```
Welcome, Manan!

```

#### 📝 Summary:

|Line|Meaning|
|---|---|
|`app.set("view engine", "ejs")`|Sets EJS as the template engine|
|`res.render("filename")`|Renders `.ejs` file from `views/`|
|`<%= variable %>`|EJS syntax to display dynamic content|

---

##### 🔄 Difference Between `res.send()` and `res.render()` in Express:

|Feature|`res.send()`|`res.render()`|
|---|---|---|
|**Purpose**|Sends a **plain response** (text, HTML, object, etc.) to the client|Renders a **template/view file** (like `.ejs`) and sends the resulting HTML|
|**Use Case**|For sending static or raw content|For sending **dynamic content** using template engine|
|**View Engine**|Not needed|Needs `app.set("view engine", "ejs")` or similar|
|**File Usage**|No template file used|Uses `.ejs` or other templating files from the `views/` folder|

### ✅ Examples:
#### 1. Using `res.send()`

```
app.get("/about", (req, res) => {
  res.send("This is a simple text or HTML page.");
});

```

#### 2. Using `res.render()`
```
app.set("view engine", "ejs");

app.get("/profile", (req, res) => {
  res.render("profile", { username: "Manan" });
});

```

📁 `views/profile.ejs`:
```
<h1>Hello, <%= username %>!</h1>

```

### 🔍 Summary in 1 Line:

- `res.send()` = **Send raw content**
- `res.render()` = **Render and send template with dynamic data**

---

## 📂 Concept of the `views` Folder and Its Relation with `view engine` (like EJS)

### 🔷 1. Why is the `views` folder needed?

When you use a **template engine** like **EJS**, Express looks for `.ejs` files **by default** inside a folder called `views`.

This folder acts as the **home directory for all your view (template) files** — like `.ejs`, `.pug`, or `.hbs`.

### 🔷 2. How it connects to `view engine`

When you write:


```

`app.set("view engine", "ejs");`
```
You're telling Express:

> "Use `.ejs` files from the `views/` folder to render HTML pages."

So, if you do:

```

`res.render("home");`
```

👉 Express will automatically look for:

`/views/home.ejs`

### 🔧 Can I change the folder name?

Yes! You can customize the views folder path using:

```
app.set("views", "my_templates");

```

### 🔷 What is `home.ejs`?

`home.ejs` is just a **template file** (a view) that is rendered when a user visits a particular route — usually the **home page (`/`)** of your website.

> It's called `home.ejs` just by convention — you can name it anything (like `main.ejs`, `index.ejs`, etc.).


---
#### 📌Here most important thing is that when we run the code by using the correct directory means directory in which "views" folder exist and also "index.js" and "package.json" are their than code completely run no need to add extra something.
###### And at that time code is:
```
const express=require("express");

const app=express();
let port=8080;

app.set("view engine","ejs");

app.get("/",(req,res)=>{

     res.render("home.ejs");

})
```

###### 📌Now if we run the code from the parent directory of the current directory than from their it shows error and error is that it cannot find the "views" named folder.
##### that means our code is search the view folder form where code is exicuted.

### This concept is only applicable for those get methods which render the EJS template... all other get methods are work as it is from their parent call also....

That means we run the code from the outside of the EJSDIR that means from the parent of the EJSDIR. =>run from => "nodemon EJSDIR/index.js"
####  Solution:

We require two add two lines for that:
### 📁 Concept of `path.join()` for the `views` Folder in Express

### 🔷 1. What is `path.join()`?

`path.join()` is a method from Node.js’s built-in `path` module.  
It helps you **safely build file paths**, especially when working across different operating systems (like Windows or Linux).
```
path.join('folder1', 'folder2', 'file.html')
// On Windows: 'folder1\\folder2\\file.html'
// On Linux/macOS: 'folder1/folder2/file.html'

```
It **prevents path issues** by automatically adding the correct slashes (`/` or `\\`).

### 🔷 2. Why do we use `path.join()` for the `views` folder?

In Express, if you want to **customize** the location of your `views` folder (instead of using the default `./views`), you should use `path.join()` to build the full path **safely and reliably**.

### ✅ Steps to use `path.join()` for `views` folder

#### 📁 Folder Structure:

```
project/
├── templates/         <-- custom folder instead of "views"
│   └── home.ejs
└── app.js

```

✅ Step-by-step code:

```
// 1️⃣ Import required modules
const express = require("express");
const path = require("path");   // Built-in Node module

const app = express();

// 2️⃣ Set EJS as view engine
app.set("view engine", "ejs");

// 3️⃣ Set custom views folder using path.join
const viewsPath = path.join(__dirname, "templates");
app.set("views", viewsPath);

// 4️⃣ Define route
app.get("/", (req, res) => {
  res.render("home", { name: "Manan" });
});

// 5️⃣ Start server
app.listen(3000, () => {
  console.log("Server is running");
});

```


#### 📌Final Example of code (from our vscode):

```
const express=require("express");

const app=express();

const path=require("path");

let port=8080;

  
app.set("view engine","ejs");

app.set("views",path.join(__dirname,"/views"));

  

app.get("/",(req,res)=>{

     res.render("home.ejs");

})


app.listen(port,()=>{

    console.log( `listening on port ${port}`);

})
```

* where Path is the package which we need to require.
* app.set("views",path.join(__dirname,"/views")) ; => this is tell the express that don't find the views folder from where you run the server... is said that you find the "views" folder at this path which is made after the applying the "path.join()" method. In short we are trying to show the path of the "views" folder.
* " __ dirname "  indicates the current directory of the index.js file. and for example here it is the backend/backend_practice/EJSDIR .
* that mean we are add the "/views" with the  directory and create the actual directory of the views folder.*

## Interpolation syntax:

###  🧩 Interpolation Syntax in EJS (Embedded JavaScript)

**Interpolation** means inserting (or embedding) dynamic data (like variables, expressions, etc.) into your HTML template.

### ✅ Main EJS Interpolation Syntax

#### 1. `<%= ... %>` → **Output (Escaped)**

- Prints the **value** and **escapes** HTML (safe from XSS).

```

`<h1>Hello, <%= name %>!</h1>`
```
If `name = "Manan"`, output:

```
`Hello, Manan!`
```

---
#### 2. `<%- ... %>` → **Output (Unescaped)**

- Prints **raw HTML** (not escaped). Use carefully!

```

`<%- "<h1>Hello</h1>" %>`
```
Output:

```
`<h1>Hello</h1>`
```

---
#### 3. `<% ... %>` → **Run JavaScript (No Output)**

- Runs JavaScript code like `if`, `for`, etc., but **does not print** anything.

```
`<% if (user) { %>   

    <p>Welcome, <%= user.name %></p>
     
<% } %>`
```

---
#### 4. `<%# ... %>` → **Comment**

- This is a comment in EJS. Won’t appear in the output HTML.

```
`<%# This is a comment %>`
```


✨ Full Example:
```
<% let items = ["Apple", "Banana", "Orange"]; %>

<ul>
  <% items.forEach((item) => { %>
    <li><%= item %></li>
  <% }); %>
</ul>

```

Output:
```
<ul>
  <li>Apple</li>
  <li>Banana</li>
  <li>Orange</li>
</ul>

```

🧠 Summary Table:

|EJS Tag|Meaning|Prints Output?|Escaped?|
|---|---|---|---|
|`<%= %>`|Output variable|✅ Yes|✅ Yes|
|`<%- %>`|Output raw HTML|✅ Yes|❌ No|
|`<% %>`|Run JS code|❌ No|—|
|`<%# %>`|Comment|❌ No|—|

---
### 📤 Passing Data to EJS from Express

To make your `.ejs` template **dynamic**, you pass data from your **Express route** to the EJS file using `res.render()`.

#### ✅ Syntax of Passing Data

```
res.render("viewFileName", { key1: value1, key2: value2 });

```
- `viewFileName` → Name of your `.ejs` file (without extension)
- `{ key1: value1 }` → Data sent to the EJS template as a JavaScript object
### ✅ Example: Passing a Name and an Array

#### 📁 Folder Structure
```
project/
├── views/
│   └── home.ejs
└── app.js

```

📄 `app.js`

```
const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    const name = "Manan";
    const fruits = ["Apple", "Banana", "Orange"];

    res.render("home", { name: name, fruits: fruits });
});

app.listen(3000, () => {
    console.log("Server is running");
});

```

📄 `views/home.ejs`

```
<h1>Hello, <%= name %>!</h1>

<ul>
  <% fruits.forEach((fruit) => { %>
    <li><%= fruit %></li>
  <% }); %>
</ul>

```

🧾 Output in Browser:

```
Hello, Manan!

- Apple
- Banana
- Orange

```

##### when the **key and value have the same name**, you can simply write the variable name inside the `{}`.

This is called **object shorthand syntax** in JavaScript.

✅ Example:
```
let name = "Manan";
let age = 21;

res.render("profile", { name, age });

```

This is the **same as writing**:
```
res.render("profile", { name: name, age: age });

```

📄 In your `profile.ejs`:
```
<h1>Name: <%= name %></h1>
<h2>Age: <%= age %></h2>

```


## Serving static Files:


In EJS (Embedded JavaScript) templating with **Express.js**, serving static files is a common task. **Static files** include:

- CSS files
- JavaScript files
- Images
- Fonts
- Other assets (like PDFs, icons, etc.)
---

### 🔧 Why Serve Static Files?

Static files are required to make your **EJS views** interactive and styled. For example:

- CSS for design
- JS for interactivity
- Images for visuals

#### 📁 Folder Structure (Example)

```
project/
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── logo.png
│
├── views/
│   └── home.ejs
│
├── app.js

```

### ⚙️ Step-by-Step Setup in Express.js

#### 1. Set the Static Folder

In your `app.js` file:
```
const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "public"))); // ⬅️ static files folder

```

#### 2. EJS Setup

```
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

```

#### 3. EJS File (e.g., `home.ejs`)

```
<!DOCTYPE html>
<html>
<head>
    <title>Home Page</title>
    <link rel="stylesheet" href="/css/style.css"> <!-- Static CSS -->
</head>
<body>
    <h1>Welcome</h1>
    <img src="/images/logo.png" alt="Logo"> <!-- Static Image -->
    <script src="/js/script.js"></script> <!-- Static JS -->
</body>
</html>

```
🟡 Notice that the path starts with `/css/...`, `/js/...` because the `public/` folder is treated as the root for static content.

#### ✅ Summary

|Step|Action|
|---|---|
|1.|Put static files in a folder like `public/`|
|2.|Use `app.use(express.static(...))` to serve them|
|3.|Link them in EJS using `/filename` style paths|

## 🧩 EJS `include`

**EJS includes** allow you to **reuse common HTML parts** (like header, footer, navbar) across multiple pages.

It helps to:

- Avoid code repetition
- Make templates cleaner
- Easily update shared layout parts

#### 🛠️ Syntax of Include

```
<%- include('filename') %>

```

✅ Use `<%-` instead of `<%=`, so the included content is **not escaped** (you want raw HTML).

---
#### 📁 Example Folder Structure

```
project/
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── home.ejs
│   └── about.ejs
│
├── app.js

```

#### 📄 header.ejs

```
<header>
  <h1>My Website</h1>
  <nav>
    <a href="/">Home</a> |
    <a href="/about">About</a>
  </nav>
</header>

```

#### 📄 footer.ejs

```
<footer>
  <p>&copy; 2025 My Website</p>
</footer>

```

#### 📄 home.ejs

```
<%- include('partials/header') %>

<h2>Welcome to the Home Page</h2>

<%- include('partials/footer') %>

```

### ⚠️ Notes

- Do **not include `.ejs` extension** when using `include()`.
- Paths are **relative to the `views/` folder**.
- Use `include` only in EJS files rendered by Express.