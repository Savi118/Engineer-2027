/*
----------------------------------
# Conditional (Ternary) Operator |
----------------------------------

JavaScript provides another way to express simple conditional decisions.
It's called the conditional operator, commonly known as the ternary operator.

## Basic syntax
-----------------------------------------------------
| condition ? expressionIfTrue : expressionIfFalse; |
-----------------------------------------------------

> [!EXAMPLE]
-------------------------------------------------
| const age = 22;                               |
| const status = age >= 18 ? "Adult" : "Minor"; |
| console.log(status);                          |
-------------------------------------------------
> Output:
---------
| Adult |
---------
> The operator evaluates the condition and produces one of two expression results.

** Understanding the structure
----------------------------------
| Ternary operator               |
|    ------------------------    |
|    | Condition: age >= 18 |    |
|    ------------------------    |
|     ↓                    ↓     |
|    True                False   |
|     ↓                    ↓     |
| ---------            --------- |
| | Adult |            | Minor | |
| ---------            --------- |
|                ↓               |
|  ----------------------------- |
|  | Result assigned to status | |
|  ----------------------------- |
----------------------------------

## if...else vs ternary
Using if...else:
--------------------------------
| let status;                  |
| if (step >= 10000) {         |
|   status = "Goal completed"; |
| } else {                     |
|   status = "Goal pending";   |
| }                            |
--------------------------------

Using ternary:
---------------------------------------------------------
| const status =                                        | 
|   steps >= 10000 ? "Goal completed" : "Goal pending"; | 
---------------------------------------------------------

Both produce the same result.

> [!ENGINEERING]
> The ternary operator is useful when choosing between two values.

> [!REMEMBER]
> The ternary operator evaluates to a value.
> It does not execute a block of statements like if...else.

## Nested ternaries:
We may encounter code like:
---------------------------------
| const status =                |
|   score >= 90 ? "Excellent" : |
|   score >= 75 ? "Good" :      |
|   score >= 50 ? "Average" :   |
|   "Needs improvement";        |
---------------------------------
This is a valid JavaScript, but deeply nested ternaries can became difficult to understand.
For complex decision-making, prefer if...else if.

> [!NOTE]
> JavaScript evaluates the nested conditional from left to right through the conditions, selecting the first matching result.

> [!ENGINEERING]
> Use ternary for simple value selection, not as a replacement for every conditional statement.


*/

// Small Exercise:
// Rewrite this using ternary operator:
{
  const steps = 12000;
  let status;

  if (steps >= 10000) {
    status = "Goal completed";
  } else {
    status = "Goal pending";
  }
}
// Don't add anything else. Just rewrite it and explain why the ternary version works.

{
  const steps = 12000;
  const status = steps >= 10000 ? "Goal completed" : "Goal pending";
  console.log(status);
}
// Ternary operator is a conditional expression, and expression can be assigned to a variable easily.
// First it checks for steps >= 10000; if it's true status = "Goal completed" and if false then status = "Goal pending".
