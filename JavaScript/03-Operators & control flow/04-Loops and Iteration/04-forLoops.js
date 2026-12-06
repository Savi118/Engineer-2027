/*
-------------
# for Loops |
-------------
The for loop is one of the most commonly used loop structures in JavaScript.

## Basic syntax
---------------------------------------------
| for (initialization; condition; update) { |
|   // Loop body                            |
| }                                         |
---------------------------------------------

----------------------------------
| for (let i = 1; i <= 5; i++) { |
|   console.log(i);              |
| }                              |
----------------------------------
Let's break this into three parts.
--------------------------------------------------------
| Three components of a for loop                       |
| ------------------                                   |
| | Initialization |                                   |
| | let i = 1      |                                   |
| ------------------                                   |
| Creates and initializes the loop counter.            |
|                                                      |
| -------------                                        |
| | Condition |                                        |
| | i <= 5    |                                        |
| -------------                                        |
| Determines whether another iteration should execute. |
|                                                      |
| ----------                                           |
| | Update |                                           |
| | i++    |                                           |
| ----------                                           |
| Updates the counter after the loop body executes.    |
--------------------------------------------------------

## How does it execute?
------------------------------------
| for-loop execution flow          |
|        ------------------        |
|        | Initialization |        |
|        ------------------        |
|      Once at the beginning       |
|                 ↓                |
|       -------------------        |
|       | Check condition |        | 
|       -------------------        |
|          ↓           ↓           |
|        True        False         |
|          ↓           ↓           |
| ----------------   ------------- |
| | Execute body |   | Exit loop | |
| ----------------   ------------- |
|      ↓                           |
| ----------                       |
| | Update |                       |
| ----------                       |
| Check condition again            |
------------------------------------

## Exact execution order
Consider:
----------------------------------
| for (let i = 1; i <= 3; i++) { |
|   console.log(i);              |
| }                              |
----------------------------------

The execution order is:
1. Initialize i = 1.
2. Check i <= 3.
3. Execute the body.
4. Update i++.
5. Check the condition again.
6. Repeat until the condition becomes false.

The initialization happens only once.
The condition is checked before every iteration.
The update happens after each completed iteration of the body.

## Manual execution trace
---------------------------------------
| Step | Operation       | Value of i |
|------|-----------------|------------|
| 1    | Initialize      | 1          |
| 2    | Condition true  | 1          |
| 3    | Print           | 1          |
| 4    | Update          | 2          |
| 5    | Condition true  | 2          |
| 6    | Print           | 2          |
| 7    | Update          | 3          |
| 8    | Condition true  | 3          |
| 9    | Print           | 3          |
| 10   | Update          | 4          |
| 11   | Condition false | 4          |
| 12   | Exit            | -          |
---------------------------------------
Output:
-----
| 1 |
| 2 |
| 3 |
-----
Notice that the update takes place even after the last printed value.
Then the condition fails.

## Counting backward
A for loop can count downward too.
----------------------------------
| for (let i = 5; i >= 1; i--) { |
|   console.log(i);              |
| }                              |
----------------------------------
Output:
-----
| 5 |
| 4 |
| 3 |
| 2 |
| 1 |
-----
The update is now a decrement.

## Incrementing by more than one
--------------------------------------
| for (let i = 0; i <= 10; i += 2) { |
|   console.log(i);                  |
| }                                  |
--------------------------------------
Output:
------
| 0  |
| 2  |
| 4  |
| 6  |
| 8  |
| 10 |
------
We can update the loop counter in many ways.

## Scope of the loop variable
This is important because we've already studied let, const, and scope.
--------------------------------------
| for (let i = 0; i < 3; i++) {      |
|   console.log(i);                  |
| }                                  |
|                                    |
| console.log(i);  // ReferenceError |
--------------------------------------

The variable i is declared with let inside the loop's scope.
It cannot be accessed outside that scope.

Compare:
-----------------------------
| let i = 0;                |
|                           |
| for (i = 0; i < 3; i++) { |
|   console.log(i);         |
| }                         |
|                           |
| console.log(i);  // 3     |
-----------------------------
Here, i was declared outside the loop, so it remains accessible afterward.

## for vs while
Both can perform repeated operations.

A for loop is commonly used when the repetition structure has a clear initialization, condition, and update.
A while loop is often useful when repetition depends on a condition and the number of iterations isn't known in advance.

Neither rule is absolute. Choose the structure that makes your intention easiest to understand.

*/
