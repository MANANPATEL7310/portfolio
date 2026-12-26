
**Node.js** is an open-source, cross-platform **JavaScript runtime environment** that allows you to run JavaScript code **outside of a web browser** — typically on a server.

## 👉 What is **Node REPL**?

**REPL** stands for:

> **R**ead – **E**val – **P**rint – **L**oop

It is an **interactive environment** in Node.js where you can:

- Type JavaScript code
- Execute it **immediately**
- See the result

### 🧪 How to Open REPL:

Just type this in your terminal:
```
node

```

You’ll enter the Node.js REPL mode:
```
> 2 + 3
5
> console.log("Hello")
Hello

```

### 💡 Exit REPL:

Type `.exit` or press `Ctrl + C` twice.

### ✅ How to Run Node.js Code in the Terminal

### 🔧 1. **Make Sure Node.js is Installed**

Check Node.js version:
```
node -v

```

### 📁 2. **Go to Your Project Folder in Terminal**

If your file is in `my-node-app` folder:
```
cd path/to/my-node-app

```
Example:
```
cd Desktop/my-node-app

```

### 📄 3. **Create a File (e.g., `app.js`)**

If not already created:
```
touch app.js   # For Linux/Mac

```

### 🧠 4. **Write Some Node.js Code in `app.js`**

Example content:

```
console.log("Hello from Node!");

```

### ▶️ 5. **Run the File in Terminal**

```
node app.js

```

✅ You’ll see:
```
Hello from Node!

```

### Process Object:
###  ✅ What is `process` in Node.js?

The **`process`** object is a **global object** in Node.js that provides information and control over the **current Node.js process** running in the system.

> It gives access to system-level info like environment, arguments, memory, etc.

#### 🔧 Commonly Used `process` Properties and Methods:
| Property/Method         | Description                                                         |
| ----------------------- | ------------------------------------------------------------------- |
| `process.argv`          | Command-line arguments (array)                                      |
| `process.env`           | Environment variables (object)                                      |
| `process.pid`           | Current process ID                                                  |
| `process.platform`      | Platform (e.g., 'win32', 'linux')                                   |
| `process.cwd()`         | Current working directory                                           |
| `process.exit([code])`  | Ends the process                                                    |
| `process.memoryUsage()` | Memory used by the process                                          |
| `process.uptime()`      | Time since process started                                          |
| `process.nextTick()`    | Executes a function after the current operation (before event loop) |
#### 🔸 Example: `process.argv`
```
// Run: node app.js Hello World

console.log(process.argv);

```

#### 🔹 Output:

```
[
  'C:\\Program Files\\nodejs\\node.exe',
  'C:\\path\\to\\app.js',
  'Hello',
  'World'
]

```

## ✅ What is `module.exports`?

- In Node.js, **each file is a module**.
- `module.exports` is used to **export variables, functions, objects, or classes** from a module so they can be used in other files.

### 🔧 Basic Usage

### 📁 File: `math.js`
```
function add(a, b) {
  return a + b;
}

module.exports = add;

```

### 📁 File: `app.js`
```
const add = require('./math');

console.log(add(2, 3)); // Output: 5

```

### 🧠 Why `module.exports`?

- Node wraps every file in a function behind the scenes.
- So your file has a local object `module`, and you attach exports to it.

### 🔁 Alternative: `exports` (shortcut)

You can also use `exports` (it's just a reference to `module.exports`):
```
// This works
exports.sub = (a, b) => a - b;

// This breaks it! ❌ Don't do this:
exports = (a, b) => a * b;

```

### 📦 Example: Exporting Multiple Items

### 📁 `math.js`
```
function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }

module.exports = {
  add,
  sub
};

```

### 📁 `app.js`
```
const math = require('./math');

console.log(math.add(5, 2)); // 7
console.log(math.sub(5, 2)); // 3

```

### 📘 Summary:

|Use Case|Code Example|
|---|---|
|Export a single function|`module.exports = myFunc`|
|Export multiple functions|`module.exports = { f1, f2 }`|
|Import in another file|`require('./filename')`|


## ✅ Exporting from a Directory in Node.js

### 📁 Folder Structure Example:

```
my-app/
├── math/
│   ├── add.js
│   ├── sub.js
│   └── index.js  <-- this file collects & exports all
├── app.js

```

### 🔸 1. `add.js`

```
function add(a, b) {
  return a + b;
}

module.exports = add;

```



### 🔸 2. `sub.js`
```
function sub(a, b) {
  return a - b;
}

module.exports = sub;

```

### 🔸 3. `index.js` (inside `math/` folder)

This file **aggregates and exports** everything in the folder.

```
const add = require('./add');
const sub = require('./sub');

module.exports = {
  add,
  sub
};

```

#### **Node.js automatically looks for `index.js`** when you `require` a folder.

### 🔸 4. `app.js` (main file)
```
const math = require('./math'); // Node finds `math/index.js`

console.log(math.add(5, 3)); // 8
console.log(math.sub(5, 3)); // 2

```

### 💡 Why use this pattern?

- Keeps code modular and clean.
- Easy to add/remove functions without changing import code.
- `index.js` acts like the **"entry point"** of a directory module.

## NPM (Node Package Manager):

1. **Library of Packages**
2. **Command line tool**

### What is NPM in Backend?

**NPM (Node Package Manager)** is a tool used primarily with **Node.js**, especially for backend development. It helps developers **install, manage, and share** libraries (packages) that are useful in backend projects.

### 📦 What NPM Does in Backend:
| Task                      | Explanation                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------- |
| **Install packages**      | Like `express`, `mongoose`, `cors`, etc. for backend functionality.                    |
| **Manage versions**       | Keeps track of which version of each package your project uses.                        |
| **Run scripts**           | You can define backend commands (e.g., `npm start`, `npm run dev`) in `package.json`.  |
| **Dependency management** | Stores all backend dependencies in `package.json` and installs them in `node_modules`. |
### 📦 Installing Packages Through NPM (Node Package Manager)

#### ✅ 1. **Install a Package Locally**

- Installed only for the current project.
```
npm install <package-name>

```

Example:
```
npm install express

```

#### ✅ 2. **Install a Package Globally**

- Available for all projects on your system.
```
npm install -g <package-name>

```

Example:
```
npm install -g nodemon

```

### 📁 What Happens on Install:

1. Creates/updates the `node_modules` folder.
2. Updates `package.json` (for version tracking).
3. Adds the package to `package-lock.json`.

### 🌐 Official Website of NPM:

**🔗 [https://www.npmjs.com](https://www.npmjs.com)**

You can:

- Search for any package (e.g., `express`, `axios`)
- See documentation and install commands
- Check version history and dependencies

### 👉"If the **parent folder already has a `package.json`**, and the child folder doesn’t, then when we try to install something inside the child folder, **it causes problems**. So that’s why we need to run `npm init -y` in the child folder to fix it."

### ✅ Correct Understanding (Yes, You're Right):

Yes, you're **correct** — the real issue is **not `node_modules`**, but the presence of a `package.json` in the **parent folder**.

Here's what happens:

### 🔍 What Happens When Installing Without `package.json` in Child Folder:

- If you **don’t have a `package.json`** in the child folder,
- and you run `npm install` from there,
- **npm will look up the directory tree** to find the nearest `package.json`,
- and **install the package in the parent folder** instead.

### 🧠 npm's Behavior:

- npm always **resolves the nearest `package.json` upward** from the current directory.
- If it **doesn't find one locally**, it goes up to the **parent** (and beyond).
- So your installation might:
    - **Not go where you expect** 
    - **Update the parent folder’s `package.json`**
    - Or sometimes even **fail**, depending on the context.

### ✅ Solution:

Run this in the **child folder** before installing anything:
```
npm init -y

```
This creates a **local `package.json`**, and now everything (install, scripts, config) stays inside the **child folder**.

### 🧾 Summary:

|Situation|What Happens|
|---|---|
|Parent has `package.json` but child doesn't|npm uses **parent's config**|
|You run `npm install` in child without `package.json`|Package may be installed in parent folder|
|You create `package.json` in child using `npm init -y`|Now npm installs and tracks packages in the child folder correctly|

---

### 👉node_modules:

##### The node_modules folder contains every installed dependency for your project.

---
### 👉package-lock.json:

##### It records the exact version of every installed dependency , including its sub-dependencies and their versions.

---
### 👉 Package.json:

##### The Package.json file contains descriptive and functional metadata about a project, such as a name, version , and dependencies.

🔸If suppose we delete the node_modules  folder and we want to now re install that folder than we can do that by using the package.json file.
for that we write in the terminal:
```
npm install  // write this inside the correct directiory.
```

npm install  => install the all the dependencies which are in the      package.json file.


🔸 now suppose we make the new directly which name is myProject and we want to use the node inside that directery than inside it we want to make the package.json there are two ways: 
1. we make the own value json file.  => npm init   // then fill  all the required data
2. we make the default value json file. =>  npm init -y  // then is create the default valued json file.


###  🔹 Local vs Global Installation of NPM Packages

#### 1. **Local Installation**

- **Command:** `npm install <package-name>` or `npm i <package-name>`
- **Location:** Installed inside the project folder, under `node_modules/`
- **Purpose:** Used _only_ within the current project.
- **Saved in:** `dependencies` (or `devDependencies`) section of `package.json` if `--save` or `--save-dev` is used.

✅ **Example:**
```
npm install express

```
This will create:
```
project/
├── node_modules/
├── package.json
└── package-lock.json

```

#### 2. **Global Installation**

- **Command:** `npm install -g <package-name>`
- **Location:** Installed system-wide, accessible from **any project**.
- **Purpose:** Mostly for command-line tools (e.g., `nodemon`, `eslint`, `npm`, etc.)

✅ **Example:**

```
npm install -g nodemon

```

🔸 Key Differences

|Feature|Local Installation|Global Installation|
|---|---|---|
|Scope|Project-specific|System-wide|
|Location|`node_modules/` in the project|Global system path (`npm root -g`)|
|Usage|Required in your code via `require()`|Used via terminal (CLI tools)|
|Example Packages|`express`, `mongoose`, etc.|`nodemon`, `eslint`, `create-react-app`|
|Need for `sudo` (Linux)|❌ No|✅ Sometimes yes|
### ✅ Global Installation + Linking to Project

Some **globally installed packages** (especially **CLI tools**) are **used directly from the terminal** and **don’t need to be linked** to the project folder.

But for **some use cases**, especially if a **package is installed globally** and you want to **use it in the current project** as if it's local, you **need to link it**.

```
npm link <package-name>

```

### 🔸 When Linking Is **NOT Needed**

- For tools like `nodemon`, `eslint`, `create-react-app`, etc., **no need to link**.
- Just run them from terminal globally.

```
npx create-react-app my-app   # no linking needed
nodemon index.js              # works globally

```


## require v/s import:
---

#### 🔸we can't selectively load only the pieces we need with require but with import , we can selectively load only the pieces we need ,  which can save memory.

#### 🔸Loading is synchronous for 'require' but can be asynchronous for 'import'.

### Most important thing is that we use if only 'require' for whole project than for every file we must use the 'require' word instead of that if we use the 'import ' than everywhere we use the same word.

#### in-short we can't use combine both of them, we use them separately.
---

### 🔹 `require` (CommonJS)

- **Syntax:** `const module = require('module')`
- **Used in:** Traditional Node.js (default)
- **Module system:** CommonJS
- **File extension:** `.js`
- **Synchronous:** Loaded at runtime
- **Works in:** All versions of Node.js (no config needed)

#### Example:
```
const fs = require('fs');

```

### 🔹 `import` (ES Module - ESM)

- **Syntax:** `import module from 'module'`
- **Used in:** Modern JavaScript (ES6+)
- **Module system:** ES Module
- **File extension:** `.mjs` or `.js` with `"type": "module"` in `package.json`
- **Asynchronous:** Parsed at compile time
- **Needs config:** Yes (see below)

#### Example:
```
import fs from 'fs';

```

---
### 🛠️ How to enable `import` in Node.js?

1. Rename your file to `.mjs` **OR**
2. Add `"type": "module"` in `package.json`
```
{
  "type": "module"
}

```

### 🔄 Can you mix `require` and `import`?

- Not easily. You **cannot use `import` in CommonJS** (`.js` without `"type": "module"`)
- You **can** sometimes `import()` dynamically in CommonJS:

---
### 🔄 What is `export` and `import`?

- **`export`**: Allows you to make parts of a file (variables, functions, classes, etc.) available to be used in another file.
- **`import`**: Brings in the exported parts from another file.

### 🧩 Two Types of Exports

### 1. **Named Exports**

You export multiple items with their names.

#### 📄 `math.js`
```
export const add = (a, b) => a + b;
export const sub = (a, b) => a - b;

```

📄 `app.js`
```
import { add, sub } from './math.js';

console.log(add(2, 3)); // 5
console.log(sub(5, 2)); // 3

```
✅ You must use the **same name** while importing.

### 2. **Default Export**

You export **only one thing** as the default from a file.

#### 📄 `greet.js`
```
export default function greet(name) {
  return `Hello, ${name}!`;
}

```

#### 📄 `app.js`
```
import greet from './greet.js';

console.log(greet('Manan')); // Hello, Manan!

```
✅ You can give **any name** while importing the default export.

### 🎯 Mixed Exports (Named + Default)

#### 📄 `utils.js`
```
export default function greet(name) {
  return `Hi, ${name}`;
}

export const upper = (str) => str.toUpperCase();
export const lower = (str) => str.toLowerCase();

```

#### 📄 `app.js`
```
import greet, { upper, lower } from './utils.js';

console.log(greet("Jay"));         // Hi, Jay
console.log(upper("hello"));       // HELLO
console.log(lower("HELLO"));       // hello

```


