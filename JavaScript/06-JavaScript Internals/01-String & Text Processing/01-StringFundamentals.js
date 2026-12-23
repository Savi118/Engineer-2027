/*
-----------------------
# String Fundamentals |
-----------------------

Strings are fundamentals to software engineering.
We'll encounter them in user input, APIs, databases, authentication, logs, file processing, search systems, and AI applications.

## What is a string?
A string is a sequence of text data represented by a series of characters or code units(UTF-16).

In JavaScript, strings are a primitive data type.
------------------------------------
| const name = "Savi";             |
| const language = "JavaScript";   |
| const message = "Hello, World!"; |
------------------------------------
All three variables contain string values.

Strings are used to represent:
- Names
- Email addresses
- Password input
- Messages
- File paths
- API responses
- JSON data
- Search queries

> [!EXAMPLE]
> Consider an application that collects fitness records.
-------------------------
| const user = {        |
|   name: "Savi"        |
|   activity: "Walking" |
|   date: "2026-12-16"  |
| };                    |
-------------------------
> Here, name, activity, and date are strings.
> The property names are also strings internally, although JavaScripts lets us write them without quote in objects literals.

## Creating strings
JavaScript provides three common ways to write string literals.

* A. Single quotes
-----------------------------
| const firstName = 'Savi'; |
-----------------------------

* B. Double quotes
-----------------------------
| const firstName = "Savi"; |
-----------------------------

* C. Template literals
-----------------------------
| const firstName = `Savi`; |
-----------------------------

All three creates string values.

The main difference is how they handle embedded quotes and interpolation.

> [!EXAMPLE]
> Embedded qoutes:
----------------------------------------------
| const message = "I'm learning JavaScript"; |
----------------------------------------------
> Using double quotes makes the apostrophe easy to include.
> Alternatively:
----------------------------------------------
| const message = 'I\'m learning JavScript'; |
----------------------------------------------
The backslash is an escape character.

** Template literals:
Template literals use backticks.

They support:
1. String interpolation.
2. Multiline strings.
3. Embedded expressions.
--------------------------------------------------------------------
| const name = "Savi";                                             |
| const age = 22;                                                  |
| const message = `My name is ${name} and I am ${age} years old.`; |
| console.log(message);                                            |
--------------------------------------------------------------------
Output:
------------------------------------------
| My name is Savi and I am 22 years old. |
------------------------------------------

${...} evaluates the expression inside the template literals and inserts its result into the string.

> [!EXAMPLE]
-----------------------------------
| const a = 10;                   |
| const b = 20;                   |
| console.log(`Total: ${a + b}`); |
-----------------------------------
> Output:
-------------
| Total: 30 |
-------------
> Notice that JavaScript evaluates a + b before inserting the result.

## String and type conversion
We studied type conversion before.

The same principles apply to strings.
-------------------------------
| const age = 22;             |
| const result = String(age); |
|                             |
| console.log(result);        |
| console.log(typeof result); |
-------------------------------
Output:
----------
| 22     |
| string |
----------

We can also use:
----------------------------
| const result = `${age}`; |
----------------------------
Both convert the numeric value into text.

But be careful with implicit conversion:
-------------------------------
| const age = 22;             |
| console.log("Age: " + age); | 
-------------------------------
Output:
-----------
| Age: 22 |
-----------
The + operator performs string concatenation because one operand is a string.

## Escape sequences
Escape sequences allow special characters to be represented inside strings.
----------------------------------
| Escape sequence | Meaning      |
|-----------------|--------------|
| \n              | New line     |
| \t              | Tab          |
| \'              | Single quote |
| \"              | Double quote |
| \\              | Backslash    |
----------------------------------

> [!EXAMPLE]
------------------------------------------------------------------
| const report = "Fitness Report\nSteps: 10000\nGoal: Achieved"; |
------------------------------------------------------------------
> Output:
------------------
| Fitness Report |
| Steps: 10000   |
| Goal: Achieved |
------------------

> [!IMPORTANT]
> A string can contain special characters even though they aren't always visible when printed.
> Emoji have a length of 2 because it is represented using a UTF-16 surrogate pair.

## A string is not an array
Consider:
------------------------------
| const name = "JavaScript"; |
------------------------------
We can access characters using an index:
-------------------------
| console.log(name[0]); |
| console.log(name[1]); |
-------------------------
Output:
-----
| J |
| a |
-----

> [!IMPORTANT]
> This look similar to array indexing, but a string is not an array.
--------------------------------------------------
| console.log(type of name);         // "string" |
| console.log(Array.isArray(name));  // false    |
--------------------------------------------------
> A string has its own behavior and methods.
> .length counts UTF-16 code units, not necessarily visible characters.

*/

// ## Understanding exercise
// Don't run the code yet.
// Predict the output and explain why.

// Q1
{
  const value = "JavaScript";
  console.log(typeof value);
  console.log(value.length);
}

/*
Answer here :
string
10

value binds to a value which is "JavaScript" and it's a string type that's why typeof return string.
The total no of character in this string is the length of value which is 10. One thing is need to be remember the space between words also counted as index in string.  
*/

// Q2
{
  const a = 10;
  const b = "20";

  console.log(a + b);
  console.log(`${a + Number(b)}`);
}

/*
Answer here :
1020
30

First one doing string concatenation. And second one converts the value into number than doing + operation that why it gives 30 as result of addition.
*/

// Q3
{
  const name = "Alex";

  console.log(`Hello ${name}`);
  console.log("Hello ${name}");
}
// Why are the outputs different?

/*
Answer here :
Hello Alex
Hello ${name}

Because "" does not allowed the embedding expression inside strings but template literals allowed that's why first log add the value of expression and in last one it prints as it is.
*/

// Q4
{
  const message = "Hello\nWorld";

  console.log(message.length);
}
// How many characters are in this string? Explain how the newline affects the count.

/*
Answer here :
11

Escape sequence characters counted as a single character like \n counted as 1 not 2 that's why total characters are 11 in this string.
*/

/* 
Q5
Why do programming languages need a separate string data type instead of representing all text as individual variables?
And in your own words, explain the difference between a string literal and a string value.
- A string data type gives text its own rules and operations. If all text were represented as separate individual variables, working with sentences, messages, and user input would become unnecessarily difficult.
*/
