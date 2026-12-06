/*
------------------------------------------------
# Functions With Loops, Conditions, and Arrays |
------------------------------------------------

## A function can contain a loop
------------------------------------------------
| function calculateTotalSteps(records) {      |
|   let total = 0;                             |
|                                              |
|   for (let i = 0; i < records.length; i++) { |
|      total += records[i];                    |
|   }                                          |
|                                              |
|   return total;                              |
| }                                            |
------------------------------------------------
This function:
- Receives an array.
- Iterates over the array.
- Accumulates a total.
- Returns the result.

> [!NOTE]
> Notice that the function doesn't need to ask the user for input or print the report.
> It only calculates the total.

## A function can contain conditions
------------------------------------------------
| function countGoalDays(records) {            |
|   let count = 0;                             |
|                                              |   
|   for (let i = 0; i < records.length; i++) { |
|     if (records[i] >= 10000) {               |
|       count++;                               |
|     }                                        |
|   }                                          |
|                                              |
|   return count;                              |
| }                                            |
------------------------------------------------
This function counts how many records reached the goal.

## Functions can call other functions
--------------------------------------------
| function calculateAverage(total, days) { |
|   return total / days;                   |
| }                                        |
--------------------------------------------

** A larger program can use multiple functions:
------------------------------------------------------------
| const total = calculateTotalSteps(records);              |
| const average = calculateAverage(total, records.length); |
------------------------------------------------------------
This is called function composition in a broad sense: one result becomes as input to another piece of logic.

> [!REMEMBER]
> The goal is to organize work into units with clear responsibilities.

## Pure functions
A pure function:
- Produces the same output for the same inputs.
- Does not modify external state or cause observable side effects.

> [!EXAMPLE]
-----------------------------
| function square(number) { |
|   return number * number; |
| }                         |
-----------------------------
> Calling square(5) always returns 25.
> It doesn't modify anything outside itself.

By contract:
---------------------------------
| const total = 0;              |
|                               |
| function addToTotal(number) { |
|   total += number;            |
| }                             |
---------------------------------
This function changes external state. It has a side effect.

> [!IMPORTANT]
> A function can modify its own local variables and still be pure.
> Pure functions are easier to test, reason about, and reuse.
> We'll explore this further when we study functional programming and software design.

*/
