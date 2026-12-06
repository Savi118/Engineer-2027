/*
----------------
# Nested Loops |
----------------

## What is a nested loop?
A nested loop is a loop inside another loop.
-------------------------------------
| for (let i = 1; i <= 3; i++) {    |
|    for (let j = 1; j <= 2; j++) { |
|       console.log(i, j);          |
|    }                              |
| }                                 |
-------------------------------------
Output:
-------
| 1 1 |
| 1 2 |
| 2 1 |
| 2 2 |
| 3 1 |
| 3 2 |
-------
The inner loop completes all iterations for every single iteration of the outer loop.

## Understanding execution
----------------------------
| Nested-loop execution    |            
| ---------------------    |
| | Outer loop: i = 1 |    |
| ---------------------    |
|           ↓              |
| ------------------------ |
| | Inner loop: j = 1, 2 | |
| ------------------------ |
|           ↓              |
| ---------------------    |
| | Outer loop: i = 2 |    |
| ---------------------    |
|           ↓              |
| ------------------------ |
| | Inner loop: j = 1, 2 | |
| ------------------------ |
|           ↓              |
| ---------------------    |
| | Outer loop: i = 3 |    |
| ---------------------    |
|           ↓              |
| ------------------------ |
| | Inner loop: j = 1, 2 | |
| ------------------------ |
----------------------------
The inner loop runs two times for every outer iteration.
Therefore, the total number of inner-loop execution is:
-------------
| 3 x 2 = 6 | 
-------------

## Practical example-workout schedule
Imagine generating a schedule for three days, with two workout sessions each day.
------------------------------------------------------
| for (let day = 1; day <= 3; day++) {               |
|   console.log(`Day ${day}`);                       |
|                                                    |
|   for (let session = 1; session <= 2; session++) { |
|       console.log(` Session ${session}`);          |
|   }                                                |
| }                                                  |
------------------------------------------------------
Output:
---------------
| Day 1       |
|   Session 1 |
|   Session 2 |
| Day 2       |
|   Session 1 |
|   Session 2 |
| Day 3       |
|   Session 1 |
|   Session 2 |
---------------

## Nested loops and patterns
A classic exercise:
---------------------------------------------------
| for (let row = 1; row <= 4; row++) {            |
|   let pattern = "";                             |
|   for (let column = 1; column <= 4; column++) { |
|     pattern += "* ";                            |
|   }                                             |
|                                                 |
|   console.log(pattern);                         |
| }                                               |
---------------------------------------------------
Output:
-----------
| * * * * |
| * * * * |
| * * * * |
| * * * * |
-----------
The outer loop determines the number of rows.
The inner loop determines how many symbols appear in each row.

## Understanding execution cost
Suppose:
------------------------------------
| for (let i = 0; i < 10; i++) {   |
|   for (let j = 0; j < 10; j++) { |
|     console.log(i, j);           |
|   }                              |
| }                                |
------------------------------------
The inner body executes 100 times.

If both loop run n times, the inner operation runs approximately:
---------------
| n x n = n^2 |
---------------
This is our first introduction to algorithmic complexity.

> [!NOTE]
> We don't need to master Big O today, but understand that nested loops can increase the number of operations significantly.
----------------------------------------------------------------
| Outer iterations | Inner iterations | Total inner executions |
|------------------|------------------|------------------------|
| 5                | 5                | 25                     |
| 10               | 10               | 100                    |
| 100              | 100              | 10000                  |
| 1000             | 1000             | 1000000                |
----------------------------------------------------------------
> This is commonly described as quadratic time complexity, or O(n^2).
> We'll revisit this when we begin DSA.
*/

// Practice Question - Multiplication-table generator
// For an input of 3, we want:
// 1  2  3
// 2  4  6
// 3  6  9
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const rawNum = await rl.question(
  "Please enter the number for multiplication table: ",
);
rl.close();
const num = Number(rawNum);
const isNumValid = Number.isFinite(num) && num > 0;

if (isNumValid) {
  for (let i = 1; i <= num; i++) {
    let row = "";
    for (let j = 1; j <= 10; j++) {
      row += i * j + " ";
    }
    console.log(row);
  }
} else {
  console.log("Invalid Number");
}
