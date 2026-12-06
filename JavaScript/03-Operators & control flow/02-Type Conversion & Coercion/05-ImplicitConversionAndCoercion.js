/*
------------------------------------
# Implicit Conversion and Coercion |
------------------------------------

JavaScript sometimes automatically converts values when operators are used.

## The addition operator
The + operator is special because it can perform both numeric addition and string concatenation.
--------------------------------------
| console.log(10 + 20);    // 30     |
| console.log("10" + 20);  // "1020" |
--------------------------------------
When string concatenation is selected, JavaScript converts the operands to string and combines them.

Compare:
------------------------------------
| console.log(10 + "5");  // "105" |
| console.log(10 - "5");  // 5     |
------------------------------------
Subtraction is a numeric operation, so JavaScript converts "5" into 5.

The same general idea applies to multiplication and division:
---------------------------------
| console.log("10" * 2);  // 20 |
| console.log("10" / 2);  // 5  |
---------------------------------

## Type coercion with Boolean values
JavaScript can also convert Booleans to numbers in numeric operations.
---------------------------------
| console.log(true + 1);   // 2 |
| console.log(false + 1);  // 1 |
---------------------------------
This happens because:
------------------------
| Number(true);   // 1 |
| Number(false);  // 0 |
------------------------

> [!ENGINEERING]
> We should understand the behavior, but don't use it to write clever application code.
> Explicit conversion is often clearer.

## The difference between + and other arithmetic operators
Try predicting these:
-------------------------
| console.log("5" + 2); |
| console.log("5" - 2); |
| console.log("5" * 2); |
| console.log("5" / 2); |
| console.log("5" % 2); |
-------------------------
Output:
------
| 52 | 
| 3  |
| 10 |
| 2  |
| 1  |
------
Simple difference is + operator performs both numeric addition and string concatenation.
Arithmetic operators other than + perform numeric coercion on their operands before performing the operation.

## Coercion with logical operators
Remember that logical operator returns operand values.
------------------------------------------
| console.log("hello" || 0);  // "hello" |
| console.log(0 || "hello");  // "hello" |
------------------------------------------
JavaScript evaluates truthiness but returns an operand.
This means it does not necessarily convert the result into a Boolean.

Compare:
----------------------------------------------
| console.log(Boolean("hello"));  // true    |
| console.log("hello" || 0);      // "hello" |
----------------------------------------------
Both use truthiness, but their results are different.

*/

// ## A real world example
// Suppose an application receives an optional display name.
const username = "";
const displayName = username || "Guest";

// The OR operator returns "Guest" because the empty string is falsy.

// But what if the user enters 0 as a valid numeric setting?

const dailyGoal = 0;
const goal = dailyGoal || 10000;

console.log(goal); // 10000
// That might be incorrect if zero is meaningful.

// Later, we'll learn ?? (nullish coalescing), which handles missing values differently.
