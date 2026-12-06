/*
-----------------------
# Loops and Iteration |
-----------------------

## The problem of repetition
Consider the program:
-------------------
| console.log(1); |
| console.log(2); |
| console.log(3); |
| console.log(4); |
| console.log(5); |
-------------------
It prints five numbers.

But what if we want to print 1000 numbers?
We could write 1000 console.log() statements, but that would be inefficient and difficult to maintain.

Instead, we can tell JavaScript to repeat an instruction.
----------------------------------
| for (let i = 1; i <= 5; i++) { |
|   console.log(i);              |
| }                              |
----------------------------------
Output:
-----
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
-----
One small structure performs the same task repeatedly.

## What is a loop?
A loop is a programming structure that repeatedly executes a block of code while a specified condition allows it to continue.
The process of repeating instructions is called iteration.

** Some important terminology:
-----------------------------------------------------------------
| Term           | Meaning                                      |
|----------------|----------------------------------------------|
| Loop           | Structure used for repetition.               |
| Iteration      | One execution cycle of a loop body.          |
| Loop condition | Determines whether another iteration occurs. |
| Loop body      | Statements executed during each iteration.   |
| Counter        | Variable commonly used to track iterations.  |
-----------------------------------------------------------------

> [!REMEMBER]
> A loop is a control-flow structure that repeatedly executes a block of statements according to a continuation condition or iteration rule.

## Why do programs need loops?
Real-world applications regularly process collections of data.

Imagine our fitness application stores:
---------------------------------------------------
| const steps = [5000, 8000, 12000, 9500, 11000]; |
---------------------------------------------------
We want to display every day's step count.

Without loops, we might write:
--------------------------
| console.log(steps[0]); |
| console.log(steps[1]); |
| console.log(steps[2]); |
| console.log(steps[3]); |
| console.log(steps[4]); |
--------------------------

With a loop:
--------------------------------------------
| for (let i = 0; i < steps.length; i++) { |
|   console.log(steps[i]);                 |
| }                                        |
--------------------------------------------
The loop automatically processes each position.

> [!NOTE]
> We'll explore arrays and iteration together more deeply in future lessons.

> [!IMPORTANT]
> A loop generally performs four things:
> 1. Initialize some state.
> 2. Check whether execution should continue.
> 3. Execute the loop body.
> 4. Update state so the next iteration can make progress.
> Different loops have different execution rules.
> However, not every loop requires an explicit counter or initialization.
> Some loops continue based on external events or changing application state.

*/
