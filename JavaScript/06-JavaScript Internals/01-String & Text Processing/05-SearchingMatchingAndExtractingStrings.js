/*
----------------------------------------------
# Searching, Matching and Extracting Strings |
----------------------------------------------

## includes() - Checking for text
Returns true if the specified substring exists; otherwise, false:
---------------------------------------------------------
| const message = "Learning JavaScript is interesting"; |
|                                                       |
| console.log(message.includes("JavaScript")); // true  |
| console.log(message.includes("Python"));     // false |
---------------------------------------------------------

Case-sensitive behavior:
---------------------------------------------------------
| console.log(message.includes("javascript")); // false |
---------------------------------------------------------
JavaScript distinguishes uppercase and lowercase letters.

## startsWith() - Checking the beginning.
Checks whether a string starts with the specified substring.
---------------------------------------------------------
| const filename = "report.pdf";                        |
|                                                       |
| console.log(filename.startsWith("report"));  // true  |
| console.log(filename.startsWith("pdf"));     // false |
---------------------------------------------------------

> [!PRACTICAL]
> Checking filename prefixes or URL schemes.

## endsWith - Checking the ending
Checks whether a string ends with the specified substring.
-----------------------------------------------------
| const filename = "report.pdf";                    |
|                                                   |
| console.log(filename.endsWith(".pdf"));  // true  |
| console.log(filename.endsWith(".jpg"));  // false |
-----------------------------------------------------

> [!PRACTICAL]
> Checking file extensions.

## indexOf() - Finding the first portion
Returns the index of the first occurrence of a substring.
----------------------------------------------
| const language = "JavaScript";             |
|                                            |
| console.log(language.indexOf("a"));  // 1  |
| console.log(language.indexOf("S"));  // 4  |
| console.log(language.indexOf("z"));  // -1 |
----------------------------------------------

> [!REMEMBER]
> Indexing starts at zero.
> -1 means the substring wasn't found.
> It returns the first matching position.

## lastIndexOf() - Finding the last position
Returns the index of the last occurrence.
-------------------------------------------------
| const language = "JavaScript";                |
|                                               |
| console.log(language.indexOf("a"));      // 1 |
| console.log(language.lastIndexOf("a"));  // 3 |
-------------------------------------------------
This is useful when a character or substring appears multiple times.

## slice() - Extracting a portion
slice() extracts a portion of a string and returns a new string.

Syntax:
---------------------------------------
| string.slice(startIndex, endIndex); |
---------------------------------------
The endIndex is excluded.
--------------------------------------------------
| const language = "JavaScript";                 |
|                                                |
| console.log(language.slice(0, 4));   // Java   |
| console.log(language.slice(4, 10));  // Script |
--------------------------------------------------

* Negative indexes
Negative indexes count backward from the end.
---------------------------------------------------
| const language = "JavaScript";                  |
|                                                 |
| console.log(language.slice(-6));      // Script |
| console.log(language.slice(-6, -3));  // Scr    |
---------------------------------------------------

> [!IMPORTANT]
> slice() doesn't modify the original string.

## Quick reference
--------------------------------------------------
| Method        | Returns | Purpose              |
|---------------|---------|----------------------|
| includes()    | Boolean | Check existence      |
| startsWith()  | Boolean | Check beginning      |
| endsWith()    | Boolean | Check ending         |
| indexOf()     | Number  | First matching index |
| lastIndexOf() | Number  | Last matching index  |
| slice()       | String  | Extract substring    |
--------------------------------------------------

*/

// Practice
// Predict the output before running the code.

// Question 1 - Searching
{
  const message = "Learning JavaScript is interesting";

  console.log(message.includes("JavaScript"));
  console.log(message.includes("javascript"));
  console.log(message.startsWith("Learning"));
  console.log(message.endsWith("interesting"));
}

/*
Answer here :
true
false
true
true
*/

// Question 2 - Finding positions
{
  const text = "banana";

  console.log(text.indexOf("a"));
  console.log(text.lastIndexOf("a"));
  console.log(text.indexOf("z"));
}

/*
Answer here :
1
5
-1
*/

// Question 3 - Extraction
{
  const language = "JavaScript";

  console.log(language.slice(0, 4));
  console.log(language.slice(4));
  console.log(language.slice(-6));
  console.log(language.slice(-6, -3));
}

/*
Answer here :
Java
Script
Script
Scr
*/

// Question 4 - Engineering reasoning

{
  // Suppose we're validating a filename

  const filename = "profile.png";

  // We need to check whether it ends with .png.
  // Which method would we use, and why would includes(".png") be a weaker check?
}

/*
Answer here :
i will choose endsWith(".png") to validating a filename extensions because it will check whether file name ends with .png or not in response it returns true or false. Choosing includes(".png") has litreally lower chance because it will check only that the substring is there or not it wouldnot check whether that substring is in the middle or end or beginning it returns true when it finds it but endsWith() will make sure that ends with .png or not.
*/
