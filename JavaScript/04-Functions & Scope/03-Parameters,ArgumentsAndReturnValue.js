/*
--------------------------------------------
# Parameters, Arguments, and Return Values |
--------------------------------------------

## The limitation of a function without input
Look at:
------------------------------------------------------
| function calculateCalories() {                     |
|   const foodWeight = 200;                          |
|   const caloriesPer100g = 150;                     |
|                                                    |
|   console.log((foodWeight/100) * caloriesPer100g); |
| }                                                  |
------------------------------------------------------
This function always calculates calories for 200g of a food with 150 calories per 100g.

What if we want to calculate a different meal?
We would need to edit the function every time.
Instead, we can let the caller supply values.

## Parameters
-------------------------------------------------------------
| function calculateCalories(foodWeight, caloriesPer100g) { |
|   const calories = (foodWeight / 100) * caloriesPer100g;  |
|                                                           |
|   console.log(calories);                                  |
| }                                                         |
-------------------------------------------------------------
Here:
- foodWeight
- caloriesPer100g
are called parameters.

Parameters are names declared in the function definition.
They represent the inputs the function expects to receive when called.

## Arguments
Now call the function:
--------------------------------
| calculateCalories(200, 150); |
--------------------------------
The value 200 and 150 are called arguments.

During this call, JavaScript binds the supplied argument values to the corresponding parameters.

Conceptually:
------------------------------------
| Parameters      | Argument value |
|-----------------|----------------|
| foodWeight      | 200            |
| caloriesPer100g | 150            |
------------------------------------

The function then calculates:
-------------------------
| (200/100) x 150 = 300 |
-------------------------

Another call:
-------------------------------
| calculateCalories(100, 60); |
-------------------------------
Produces 60 calories.

We now have one function that can process many different inputs.

> [!REMEMBER]
> Parameters are the names in the definition.
> Arguments are the values supplied in the call.

## Return values
So far, our function prints its answer:
-------------------------------------------------------------
| function calculateCalories(foodWeight, caloriesPer100g) { |
|   const calories = (foodWeight / 100) * caloriesPer100g;  |
|                                                           |
|   console.log(calories);                                  |
| }                                                         |
-------------------------------------------------------------
But printing is not the same as producing a result for another part of the program to use.

Consider:
--------------------------------------------------
| const breakfast = calculateCalories(200, 150); |
--------------------------------------------------

If the function only uses console.log(), what is stored in breakfast?
Answer:
--------------
| undefined. |
--------------
Why?
Because the function did not explicitly return a value.
JavaScript functions without an explicit return value return undefined.

Let's change the function:
-------------------------------------------------------------
| function calculateCalories(foodWeight, caloriesPer100g) { |
|   const calories = (foodWeight / 100) * caloriesPer100g;  |
|                                                           |
|   return calories;                                        |
| }                                                         |
-------------------------------------------------------------
Now:
--------------------------------------------------
| const breakfast = calculateCalories(200, 150); |
| console.log(breakfast);                        |
--------------------------------------------------
Output:
-------
| 300 |
-------
The function gives a value back to the code that called it.

## Return value as a contract
A function can be understood through three questions:
1. What input does it receive?
2. What work does it perform?
3. What output does it produce?

> [!EXAMPLE]
-------------------------------------------------------------
| function calculateCalories(foodWeight, caloriesPer100g) { |
|   return (foodWeight/100) * caloriesPer100g;              |
| }                                                         |
-------------------------------------------------------------
> This function has a simple contract:
---------------------------------------------------------------------
| Input                                                   2 numbers |      
| Food weight and calories per 100g                                 |
|-------------------------------------------------------------------|
| Processing                                            Calculation |
| Weight divided by 100, multiplied by calorie density              |
|-------------------------------------------------------------------|
| Output                                                     Number |
| Calculated calories                                               |
---------------------------------------------------------------------

The calorie function doesn't need to know what breakfast or lunch means.
It only performs its own job.

This is an early example of seperation of responsibility.

## What happens after return?
------------------------
| function test() {    |
|   console.log("A");  |
|   return 10;         |
|   console.log("B");  |
| }                    |
|                      |
| console.log(test()); |
------------------------
Output:
------
| A  |
| 10 |
------
B is never printed.
When a return statement executes, it ends the current function execution and sends the result back to the caller.
Any normal statements after that return in the same execution path will not run.

*/

// Exercise
// Predict the result:
// Then explain the difference between result and answer.

function calculate(a, b) {
  const result = a + b;
  return result * 2;
}

const answer = calculate(5, 10);
console.log(answer);

/*
30
result = 5 + 10
answer = (result * 2)
answer = 30
*/
