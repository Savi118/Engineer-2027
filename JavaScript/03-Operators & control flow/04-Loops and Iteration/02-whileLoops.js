/*
---------------
# while Loops |
---------------

## What is a while loop?
A while loop repeatedly executes its body as long as its condition evaluates to a truthy value.

Syntax:
-----------------------
| while (condition) { |
|   // Repeated code  |
| }                   |
-----------------------

-------------------------
| let count = 1;        |
|                       |
| while (count <= 5) {  |
|   console.log(count); |
|                       |
|   count++;            |
| }                     |
-------------------------
Output:
-----
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
-----

Let's understand what happens internally, step by step.

## How does a while loop execute?
Consider:
-------------------------
| let count = 1;        |
|                       |
| while (count <= 3) {  |
|   console.log(count); |
|   count++;            |
| }                     |
-------------------------

-----------------------------------------
| While-loop execution flow             |
|        ------------------------       |
|        | Initialize count = 1 |       |
|        ------------------------       |
|                   ↓                   |
|          --------------------         |
|          | Check count <= 3 |         |
|          --------------------         |
|          ↓                  ↓         |
|        True               False       |
|          ↓                  ↓         |
| ---------------------   ------------- |
| | Execute loop body |   | Exit loop | |
| ---------------------   ------------- |
|          ↓                            |
| -------------------                   |
| | Increment count |                   |
| -------------------                   |
| Return to condition                   |
-----------------------------------------
Let's manually trace the values.
-----------------------------------------------------------------------------
| Iteration | count before condition | count <= 3 | Printed | Updated count |
|-----------|------------------------|------------|---------|---------------|
| 1         | 1                      | true       | 1       | 2             |
| 2         | 2                      | true       | 2       | 3             |
| 3         | 3                      | true       | 3       | 4             |
| 4         | 4                      | false      | Nothing | Loop ends     |
-----------------------------------------------------------------------------
Notice that the condition is checked again after every iteration.

## Why is the update important?
Look at this program:
-------------------------
| let count = 1;        |
|                       |
| while (count <= 5) {  |
|   console.log(count); |
| }                     |
-------------------------
What happens?
count never changes.

The condition:
---------------
| count <= 5; |
---------------
remains true forever.
The loop never terminates normally.

This is an infinite loop.
We'll investigate infinite loops in more detail later.

## Practical example- calorie accumulation
Imagine we have calories values for several meals.
------------------------------------------
| const calories = [400, 550, 300, 650]; |
|                                        |
| let index = 0;                         |
| let totalCalories = 0;                 |
|                                        |
| while (index < calories.length) {      |
|   totalCalories += calories[index];    |
|                                        |
|   index++;                             |
| }                                      |
|                                        |
| console.log(totalCalories);  // 1900   |
------------------------------------------

Let's understand the variables:
- index identifies the current position.
- totalCalories accumulates the sum.
- index < calories.length determines whether another meal exists.
- index++ moves to the next position.

This pattern is extremely common in programming.

> [!IMPORTANT]
> One distinction worth recording:
> - index is a position counter.
> - totalCalories is an accumulator.
> - calories[index] accesses the current element.
> - index++ advances to the next position.
> An accumulator maintains a running result across iterations.
> This pattern appears frequently in financial calculations, analytics, statistics, and data processing.

## A while loop may execute zero times
-------------------------
| let count = 10;       |
|                       |
| while (count <= 5) {  |
|   console.log(count); |
| }                     |
-------------------------
Nothing prints.
Why?
The condition is checked before entering the loop body. Since the condition is initially false, the loop body never executes.

> [!NOTE]
> Remember this property.

*/
