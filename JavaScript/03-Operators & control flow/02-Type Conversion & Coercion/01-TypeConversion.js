/*
-------------------
# Type Conversion |
-------------------

## Understanding the problem

Imagine we're building a calculator.

A user enters: 100
We might assume JavaScript receives the number 100.
But when we collect input using Node.js:
--------------------------------------------------------
| const input = await rl.question("Enter a number: "); |
--------------------------------------------------------
The returned value is a string.

Even if the user enters 100, JavaScript receives "100".

This creates a problem when we want to perform calculations.
------------------------------
| const input = "100";       |
| const result = input + 50; |
| console.log(result);       |
------------------------------
Output:
---------
| 10050 |
---------
Why?
Because JavaScript sees a string and a number with + operator, perform string concatenation.
We need a way to convert the string into a number.

## What is type conversion?
Type conversion is the process of changing a value from one data type to another.
------------------------------------------------
| const age = "22";                            |
| const numericAge = Number(age);              |
| console.log(numericAge);         // 22       |
| console.log(typeof numericAge);  // "number" |
------------------------------------------------
The original age still contains the string "22".
Number(age) produces a new numeric value.

** There are two important categories.

1. Explicit conversion 
(Developer-controlled)
The developer deliberately converts a value.
------------------
| Number("100"); |
| String(100);   |
| Boolean(1);    |
------------------

2. Implicit conversion (coercion)
(JavaScript-controlled)
JavaScript automatically converts values when an operation requires it.
---------------------
| "10" - 5;  // 5   |
| "10" + 5;  // 105 |
---------------------

> [!IMPORTANT]
> Conversion describes the general purpose.
> Coercion commonly refers to automatic, implicit conversion performed by JavaScript.

*/
