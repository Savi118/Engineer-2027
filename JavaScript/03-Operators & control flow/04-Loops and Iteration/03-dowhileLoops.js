/*
--------------------
# do...while Loops |
--------------------

## What problem does do...while solve?
Consider a program that asks a user for their age.
We want to ask the user at least once, regardless of the initial condition.

A normal while loop might not execute if its condition starts false.
A do...while loop guarantees that its body executes at least once.

Syntax:
----------------------------
| do {                     |
|   // Code executes first |
| } while (condition);     |
----------------------------

-------------------------
| let count = 10;       |
|                       |
| do {                  |
|   console.log(count); |
| } while (count < 5);  |
-------------------------
Output:
------
| 10 |
------
Even though the condition is false, the body executes once.

## How does it execute?
-----------------------------------
| Do-while execution flow         |
|        ---------------------    |
|        | Execute loop body |    |
|        ---------------------    |
|                   ↓             |
|       -------------------       |
|       | Check condition |       |
|       -------------------       |
|          ↓           ↓          |
|        True        False        |
|          ↓           ↓          |
| ---------------   ------------- |
| | Repeat body |   | Exit loop | |
| ---------------   ------------- |
-----------------------------------

Compare:
---------------------------
| let count = 10;         |
|                         |
| while (count < 5) {     |
|   console.log("While"); |
| }                       |
---------------------------
Nothing prints.

But:
------------------------------
| let count = 10;            |
|                            |
| do {                       |
|   console.log("Do while"); |
| } while (count < 5);       |
------------------------------
Output:
------------
| Do while |
------------

## Practical example - user input
--------------------------------------------------------------------
| import * as readline from "node:readline/promises";              |
| import { stdin as input, stdout as output } from "node:process"; |
|                                                                  |
| const rl = readline.createInterface({ input, output });          |
|                                                                  |
| let age;                                                         |
|                                                                  |
| do {                                                             |
|   const rawAge = await rl.question("Enter your age: ");          |
|   age = Number(rawAge);                                          |
|                                                                  |
|   if (!Number.isFinite(age) || age <= 0) {                       |
|     console.log("Please enter a valid positive age.");           |
|   }                                                              |
| } while (!Number.isFinite(age) || age <= 0);                     |
|                                                                  |
| console.log(`Your age is ${age}`);                               |
| rl.close();                                                      |
--------------------------------------------------------------------
This example asks at least once and repeats until the condition becomes false.

> [!REMEMBER]
> This is an introduction to combining loops, conditions, and validation.
> We'll later improve this program with cleaner error handling.

## while loop vs do...while loop
----------------------------------------------------------------
| while loop                 | do...while loop                 |
|----------------------------|---------------------------------|
| Condition first            | Body first                      |
|----------------------------|---------------------------------|
| 1. Checks condition.       | 1. Execute body.                |
| 2. If true, execute body.  | 2. Check condition.             |
| 3. Repeat condition check. | 3. If true, execute body again. |
----------------------------------------------------------------

*/
// -------------------------------------------------------
// Project: Age Input Validator

// Build a small Node.js program using do...while.

// Requirements:
// 1. Ask the user for their age at least once.
// 2. Convert the input into a number.
// 3. Reject NaN, Infinity, zero, and negative values.
// 4. Keep asking until the input is valid.
// 5. Display the accepted age.
// 6. Close the readline interface.

// Constraints:
// - Use do...while.
// - Use Number().
// - Use Number.isFinite().
// - Do not use functions or arrays.
// - Implement independently.
// -------------------------------------------------------

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

let age;
let isAgeValid;
/*
Let's determine the evaluation here:
Let's take age some value: 
----------------------------------------------------------
| Value    | Number.isFinite(age) | age > 0 | isAgeValid |
|----------|----------------------|---------|------------|
| 0        | true                 | false   | false      |
| Infinity | false                | true    | false      |
| NaN      | false                | false   | false      |
| -2       | true                 | false   | false      |
| 2        | true                 | true    | true       |
----------------------------------------------------------
*/
do {
  const rawAge = await rl.question("Enter your age: ");
  age = Number(rawAge);
  isAgeValid = Number.isFinite(age) && age > 0;
  if (!isAgeValid) {
    console.log("Please enter a valid positive age.");
  }
} while (!isAgeValid);

console.log(`Your age is ${age}.`);
rl.close();
