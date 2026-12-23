/*
-------------------------------------
# String Methods and Transformation |
-------------------------------------

## Case transformation
JavaScript provides two commonly used methods:
-------------------------------------------------------
| const language = "JavaScript";                      |
|                                                     |
| console.log(language.toUpperCase());  // JAVASCRIPT |
| console.log(language.toLowerCase());  // javascript |
-------------------------------------------------------

> [!REMEMBER]
> Both return new strings.
> The original string remains unchanged.

> [!PRACTICAL]
> Normalizing user input before comparing values
-----------------------------------------------------
| const role = "  ADMIN  ";                         |
| const normalizedRole = role.trim().toLowerCase(); |
|                                                   |
| console.log(normalizedRole);   // admin           |
-----------------------------------------------------

## Removing whitespace
Whitespaces includes spaces, tabs, and line breaks.
-------------------------------------------------------
| const text = "   Hello World   ";                   |
|                                                     |
| console.log(text.trim());       // "Hello World"    |
| console.log(text.trimStart());  // "Hello World   " |
| console.log(text.trimEnd());    // "   Hello World" |
-------------------------------------------------------

-----------------------------------------
| Method      | Removes whitespace from |
|-------------|-------------------------|
| trim()      | Both ends               |
| trimStart() | Beginning               |
| trimEnd()   | End                     |
-----------------------------------------

> [!IMPORTANT]
> These methods don't remove whitespace between words.

## Repeating strings
repeat(count) returns a new string containing the original string repeated the specified number of times.
--------------------------------------------
| const symbol = "*";                      |
| console.log(symbol.repeat(5));  // ***** |
--------------------------------------------

> [!EXAMPLE]
----------------------------------------------------
| const seperator = "-";                           |
| console.log(seperator.repeat(10)); // ---------- |
----------------------------------------------------

> [!REMEMBER]
> The count must be non-negative.
> A negative count throws a RangeError.

## Replacing text
Two important methods:

- replace()
Replaces the first matching occurrence when using a string search value.
-------------------------------------------------------------------
| const message = "JavaScript is great. JavaScript is powerful."; |
| console.log(message.replace("JavaScript", "JS"));               |
| // JS is great. JavaScript is powerful.                         |
-------------------------------------------------------------------

- replaceAll()
Replaces all matching occurrences.
-------------------------------------------------------------------
| const message = "JavaScript is great. JavaScript is powerful."; |
| console.log(message.replaceAll("JavaScript", "JS"));            |
| // JS is great. JS is powerful.                                 |
-------------------------------------------------------------------

Both return new strings.
Neither modifies the original.

> [!IMPORTANT]
> replace() and replaceAll() also accept regular expressions.
> We'll explore during pattern matching topic.

*/

// Practice
// Try these without executing the code first

// Question 1 - Output prediction
{
  const username = "   SAKSHAM   ";

  console.log(username.trim().toLowerCase());
  console.log(username);
}

/*
Answer here :
saksham
SAKSHAM
*/

// Question 2 - Output prediction
{
  const word = "Hello";

  console.log(word.repeat(3));
  console.log(word.replace("l", "x"));
  console.log(word.replaceAll("l", "x"));
}

/*
Answer here :
HelloHelloHello
Hexlo
Hexxo
*/

// Question 3 - Conceptual understanding
{
  let message = "Hello World";

  message.replace("World", "JavaScript");

  console.log(message);
}
// Why does this code print the original string?

/*
Answer here :
Hello World

.replace returns a new string and we didn't reassigned that new string to message that's why it printing the original string instead of new modified string.
*/

/* 
Question 4 - Practical thinking

Suppose a user enters:
-----------------
|     ADMIN     |
-----------------
We need to normalize the input so that it becomes:
---------
| admin |
---------
Which string methods would we use, and in what order?

- We use two string method first trim() to clean the white spaces in the text and then second toLowerCase() to transform it into lowercase.
-----------------------------------------------------
| const text = "    ADMIN    ";                     |
| const normalizedText = text.trim().toLowerCase(); |
|                                                   |
| console.log(normalizedText);                      |
-----------------------------------------------------
*/
