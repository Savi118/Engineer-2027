/*
-------------------------------------
# Loop Execution and Infinite Loops |
-------------------------------------

## What is an infinite loop?
An infinite loop is a loop that doesn't terminate under its current execution conditions.
-------------------------------
| while (true) {              |
|   console.log("Running...") |
| }                           |
-------------------------------
The condition is always true, so the loop continues indefinitely unless something interrupts it.

> [!EXAMPLE]
-------------------------
| let count = 1;        |
|                       |
| while (count <= 5) {  |
|   console.log(count); |
| }                     |
-------------------------
> The variable never changes, so the condition never becomes false.

## Three common causes

* Cause 1 - Missing update
---------------------
| let i = 10;       |
|                   |
| while (i > 5) {   |
|   console.log(i); |
|   // Missing i++  |
| }                 |
---------------------

* Cause 2 - Incorrect condition
---------------------
| let i = 10;       |
|                   |
| while (i > 5) {   |
|   console.log(i); |
|   i++;            |
| }                 |
---------------------
The value increases, so i > 5 remains true.

* Cause 3 - Incorrect update direction
-----------------------------------
| for (let i = 10; i >= 0; i++) { |
|   console.log(i);               |
| }                               |
-----------------------------------
The counter increases, but the condition expects it to decrease.

## How to prevent infinite loops

Before writing a loop, identify:
1. The initial state.
2. The condition that allow execution.
3. What changes during every iteration.
4. Why the condition will eventually become false.

This is called reasoning about loop termination.

## Manual tracing
Consider:
---------------------
| let i = 2;        |
|                   |
| while (i < 20) {  |
|   console.log(i); |
|   i *= 2;         |
| }                 |
---------------------

Trace it:
-----------------------------------------------
| Iteration | i  | Condition | Output | New i |
|-----------|----|-----------|--------|-------|
| 1         | 2  | true      | 2      | 4     |
| 2         | 4  | true      | 4      | 8     |
| 3         | 8  | true      | 8      | 16    |
| 4         | 16 | true      | 16     | 32    |
| 5         | 32 | false     | -      | -     |
-----------------------------------------------

Output:
------
| 2  |
| 4  |
| 8  |
| 16 |
------

> [!REMEMBER]
> Manual tracing is an extremely useful debugging skill.
> Don't always depend on running code to understand what it does.

*/
