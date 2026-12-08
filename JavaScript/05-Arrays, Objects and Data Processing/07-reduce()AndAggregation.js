/*
----------------------------
# reduce() and Aggregation |
----------------------------

JavaScript's most powerful array methods: reduce().

It can be confusing at first, so we'll build the mental model before using complex examples.

## What problem does reduce() solve?
Suppose we have an array of daily steps:
---------------------------------------------
| const steps = [5000, 8000, 12000, 10000]; |
---------------------------------------------
We want to calculate the total steps.

We already know how to do this using a loop:
------------------------------------
| let total = 0;                   |
|                                  |
| for (const stepCount of steps) { |
|  total += stepCount;             |
| }                                |
| console.log(total);              |
------------------------------------

Notice what's happening:
1. We start with a value: 0.
2. We take the first array element.
3. We combine it with our current total.
4. We store the updated total.
5. We repeat until the array ends.

This process is called accumulation.

reduce() provides a way to express this process directly.

## Understanding the accumulator
Before learning the syntax, understand these two concepts.
- Accumulator: The value that keeps receiving the result of each operation.
- Current element: The element currently being processed from the array.

Imagine this:
----------------------------------
|      Calculate total steps     |
|   ---------------------------  |
|   | Start: 0 → +5000 → 5000 |  |
|   ---------------------------  |
|   ---------------------------  |
|   | 5000 → +8000 → 13000    |  |
|   ---------------------------  |
|   ---------------------------  |
|   | 13000 → +12000 → 25000  |  |
|   ---------------------------  |
|   ---------------------------  |
|   | 25000 → +10000 → 35000  |  |
|   ---------------------------  |
| Final accumulated value: 35000 |
----------------------------------
The accumulator changes after every iteration.

## Basic reduce() syntax
----------------------------------------------------------------
| const result = array.reduce((accumulator, currentValue) => { |
|   return accumulator + currentValue;                         |
| }, initialValue);                                            |
----------------------------------------------------------------

Let's examine each part.
--------------------------------------------------------
| Part         | Meaning                               |
|--------------|---------------------------------------|
| accumulator  | Value carried from previous iteration |
|--------------|---------------------------------------|
| currentValue | Current array element                 |
|--------------|---------------------------------------|
| return       | New accumulator value                 |
|--------------|---------------------------------------|
| initialValue | Starting accumulator value            |
--------------------------------------------------------

> [!EXAMPLE]
---------------------------------------------------------------
| const steps = [5000, 8000, 12000, 10000];                   |
|                                                             |
| const total = steps.reduce((accumulator, currentValue) => { |
|   return accumulator + currentValue;                        |
| }, 0);                                                      |
| console.log(total);  // 35000                               |
---------------------------------------------------------------
> This 0 is the initial accumulator value.

## Trace the execution manually
Array:
---------------
| [5, 10, 15] |
---------------
Initial value:
-----
| 0 |
-----

Trace:
------------------------------------------------------
| Iteration | Accumulator | Current | Returned value |
|-----------|-------------|---------|----------------|
| 1         | 0           | 5       | 5              |
| 2         | 5           | 10      | 15             |
| 3         | 15          | 15      | 30             |
------------------------------------------------------
Final result:
------
| 30 |
------

> [!IMPORTANT]
> The returned value becomes the accumulator for the next iteration.

This is the central mechanism of reduce().

## More practical examples

> [!EXAMPLE]
> A - Calculate total calories
---------------------------------------------------------------
| const calories = [250, 400, 150, 600];                      |
|                                                             |
| const totalCalories = calories.reduce((total, calorie) => { |
|   return total + calorie;                                   |
| }, 0);                                                      |
| console.log(totalCalories);  // 1400                        |
---------------------------------------------------------------

> B - Count goal days
---------------------------------------------------------
| const steps = [5000, 12000, 8000, 15000, 10000];      |
|                                                       |
| const goalDays = steps.reduce((count, stepCount) => { |
|   if (stepCount >= 10000) {                           |
|     return count + 1;                                 |
|   }                                                   |
|                                                       |
|   return count;                                       |
| }, 0);                                                |
| console.log(goalDays);  // 3                          |
---------------------------------------------------------
> Notice: the accumulator doesn't have to be a sum of array elements. Here, it is a counter.

> C - Find maximum value
----------------------------------------------------
| const steps = [5000, 12000, 8000, 15000, 10000]; |
|                                                  |
| const maximum = steps.reduce((max, current) => { |
|   return current > max ? current : max;          |
| }, steps[0]);                                    |
| console.log(maximum);  // 15000                  |
----------------------------------------------------
> This example assumes the array is non-empty.
> For an empty array, step[0] is undefined, so the result would not be a meaningful maximum.
> Empty input needs handling.

## reduce() vs loop
----------------------------------------------------------------------------------
| Loop                                  | reduce()                               |
|---------------------------------------|----------------------------------------|
| We manage the accumulator variable    | Method manages accumulator progression |
|---------------------------------------|----------------------------------------|
| We write the iteration structure      | Method handles iteration               |
|---------------------------------------|----------------------------------------|
| Can express many kinds of processing  | Can express many kinds of processing   |
|---------------------------------------|----------------------------------------|
| Often easier for complex control flow | Often concise for aggregation          |
----------------------------------------------------------------------------------
Neither is automatically better.

Use a loop if it makes the logic easier to understand.
Use reduce() when the accumulation pattern is clear and readable.

*/
// Understanding exercises
// Don't execute these until you've predicted them.

// Exercise 1 - Sum
{
  const numbers = [3, 5, 7];

  const result = numbers.reduce((total, number) => {
    return total + number;
  }, 0);
}
// What is result?

/*
Answer here :
15
*/

// Exercise 2 - Product
{
  const numbers = [2, 3, 4];

  const result = numbers.reduce((product, number) => {
    return product * number;
  }, 1);
}
// What is result? Why does the initial value start at 1 instead of 0?

/*
Answer here :
24

Multiplication with 0 gives 0 as a product that's why we have to use 1.
*/

// Exercise 3 - Counting
{
  const steps = [4000, 12000, 8000, 15000, 10000];

  const result = steps.reduce((count, stepCount) => {
    if (stepCount >= 10000) {
      return count + 1;
    }

    return count;
  }, 0);
}
// What is the final result?

/*
Answer here :
3
*/

// Exercise 4 - Debugging
// What is wrong with this code?
{
  const numbers = [10, 20, 30];

  const total = numbers.reduce((sum, number) => {
    sum + number;
  }, 0);

  console.log(total);
}
// Explain why it happens and how you would fix it.

/*
Answer here :
return statement before doing sum + number is missing
{
  const numbers = [10, 20, 30];

  const total = numbers.reduce((sum, number) => {
    return sum + number;
  }, 0);

  console.log(total);
}
*/

// Exercise 5 - Your own words
// Explain what reduce() does without using the phrase "it reduces an array."
/*
Answer here :
reduce() processes array elements one by one, carrying a result called the accumulator from one callback execution to the next. It returns the final accumulator value.
That final value could be a number, string, object, or even another array.
*/
