/*
----------------------------------------
# String Immutability and Manipulation |
----------------------------------------

## What is string immutability?
JavaScript strings are immutable.

Immutability means that once a string value exists, its content cannot be changed in place.
Consider:
--------------------------------
| let language = "JavaScript"; |
| language[0] = "Y";           |
| console.log(language);       |
--------------------------------
It remains:
--------------
| JavaScript |
--------------
Why?
Because indexing provides access to string characters, not a way to modify the string's contents.

## Reassignment versus mutation
This distinction is important.
--------------------------------
| let language = "JavaScript"; |
| language = "Python";         |
| console.log(language);       |
--------------------------------
Output:
----------
| Python |
----------
Did we modify the original string?
No. We reassigned the variable binding to a different string value.

Compare:
-------------------------------------------------
| Operation                         | Possible? |
|-----------------------------------|-----------|
| Read a character                  | Yes       |
| Change a character using indexing | No        |
| Reassign a let variable           | Yes       |
| Reassign a const variable         | No        |
| Create a modified string          | Yes       |
-------------------------------------------------

## Creating modified strings
Because strings are immutable, string methods generally return new string values.
--------------------------------------------
| const original = "javascript";           |
|                                          |
| const modified = original.toUpperCase(); |
|                                          |
| console.log(original);                   |
| console.log(modified);                   |
--------------------------------------------
Output:
--------------
| javascript |
| JavaScript |
--------------
The original string aren't modified.

## Why this matters in enginnering
Imagine a system processing email addresses:
-------------------------------------------------------
| const email = "  USER@EXAMPLE.COM  ";               |
| const normalizedEmail = email.trim().toLowerCase(); |
| console.log(email);                                 |
| console.log(normalizedEmail);                       |
-------------------------------------------------------
Output:
----------------------
|   USER@EXAMPLE.COM |  
| user@example.com   |
----------------------
The original remains unchanged, while the transformed string is stored seperately.

This pattern is useful for input normalization, search, authentication workflows, and data processing.

> [!REMEMBER]
> String methods generally return new string values.
> Most string transformation methods return new strings, but not every string method returns a string.
 
*/

// Understanding Question
// Predict this:

// Q1
{
  let text = "Hello";

  text.toUpperCase();
  console.log(text);

  text = text.toUpperCase();
  console.log(text);
}
// What are the two outputs, and why are they different?
// Explain the difference between calling a string method and assigning its returned value back to a variable.

/*
Answer here :
Hello
HELLO

Because text.toUpperCase() modified and return new string but we didn't store it any variable container but in next attempt we modified it and reassigned new string to the text variable so first log reffered to the original string and second log reffered to the new modified string.
*/

// Q2

{
  let message = "Hello";

  let newMessage = message.replace("H", "Y");

  console.log(message);
  console.log(newMessage);
}
// Explain what happens to the original string and the returned value.

/*
Answer here :
Hello
Yello

.replace returns a new modified string by replacing H with Y.
*/

// Q3
{
  let name = "Alex";
  name = "Sam";
}
// If strings are immutable, why does this work?
// Explain why this is not a violation of string immutability.

/*
Answer here:
Because let allow us to reassigned it binding to different values.
Immutability means modifying the original string but in this case we are just reassigning the variable binding with different or another value that's different than immutability.
*/
