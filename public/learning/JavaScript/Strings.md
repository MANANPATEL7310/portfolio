## String and its type:

* A **string** in JavaScript is a **sequence of characters** used to represent text.

1. Single-quoted string:
     let str1 = 'Hello';
2. Double-quoted string:
     let str2 = "World";
3. Template literals (backticks):
     let str3 = `Hello, ${str2}`;
4. Empty String:
       let str= " ";
## String Indices:

 - Each character in a string has a **position (index)**.
- Indexing starts from **0**.
- You can access characters using **bracket notation**: `string[index]`.
     e.x:
      let str = "HELLO";
		str[0]  // "H"
		str[1]  // "E"
		str[2]  // "L"
		str[3]  // "L"
		str[4]  // "O"
		str[5]  // undefined (out of range)

 ✅ Use (`str.length`) to get total number of characters.  
✅ Last character index is `str.length - 1`.

"Tony" + " " + "Stark" = "Tony Stark";
"Tony" + 1= "Tony1"