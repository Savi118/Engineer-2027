/*
-------------------------------------------
# Iteration and Array Processing Patterns |
-------------------------------------------

Before learning methods like map() and filter(), we need to understand the common operation they represent.

There are four fundamental patterns:
1. Accumulation - combine values into one result.
2. Counting - count elements matching a condition.
3. Transformation - convert each element into another value.
4. Selection - keep elements matching a condition.

We have already practiced accumulation and counting

## Pattern 1 - Accumulation
Calculate total steps.
--------------------------------------
| const steps = [8000, 12000, 5000]; |
|                                    |
| let total = 0;                     |
|                                    |
| for (const step of steps) {        |
|   total += step;                   |
| }                                  |
|                                    |
| console.log(total);  // 25000      |
--------------------------------------
Here we're using for...of.
Unlike a traditional for loop, for...of directly gives us each value instead of its index.

Compare: 
--------------------------------------------
| for (let i = 0; i < steps.length; i++) { |
|   console.log(steps[i]);                 |
| }                                        |
--------------------------------------------
And:
-------------------------------
| for (const step of steps) { |
|   console.log(step);        |
| }                           |
-------------------------------

> [!IMPORTANT]
> Use the first when we need the index.
> Use the second when we only need each value.

## Pattern 2 - Counting

---------------------------------------------
| const steps = [8000, 12000, 5000, 15000]; |
|                                           |
| let goalDays = 0;                         |
|                                           |
| for (const step of steps) {               |
|   if (step >= 10000) {                    |
|     goalDays++;                           |
|   }                                       |
| }                                         |
|                                           |
| console.log(goalDays);  // 2              |
---------------------------------------------
We start at zero and increment only when the condition is true.

## Pattern 3 - Transformation
Suppose we want to convert steps into kilometers using an illustrative conversion factor of 1300 steps per kilometer.
---------------------------------------
| const steps = [13000, 6500, 26000]; |
|                                     |
| const kilometers = [];              |
|                                     |
| for (const step of steps) {         |
|   kilometers.push(step/1300);       |
| }                                   |
|                                     |
| console.log(kilometers);            |
---------------------------------------
Output:
---------------
| [10, 5, 20] |
---------------
Notice:
- The original array remains unchanged.
- A new array stores transformed values.
- Each input element produces one output element.

## Pattern 4 - Selection
Suppose we want only days that achieved the 10000 - step goal.
---------------------------------------------
| const steps = [8000, 12000, 5000, 15000]; |
|                                           |
| const goalDays = [];                      |
|                                           |
| for (const step of steps) {               |
|   if (step >= 10000) {                    |
|     goalDays.push(step);                  |
|   }                                       |
| }                                         |
|                                           |
| console.log(goalDays);  // [12000, 15000] |
---------------------------------------------
The output array contains only matching elements.


*/
