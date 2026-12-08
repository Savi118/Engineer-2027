/*
------------------------------------------------------------
# Array Methods : map(), filter(), find(), some(), every() |
------------------------------------------------------------

JavaScript's built in array methods express common data-processing patterns more clearly than manual loops.

## Why do these methods exist?
Suppose we have fitness records:
-------------------------------
| const records = [           |
|   { day: 1, steps: 8500 },  |
|   { day: 2, steps: 12000 }, |
|   { day: 3, steps: 4500 },  |
|   { day: 4, steps: 10000 }, |
| ];                          |
-------------------------------
We already know how to process this with loops.

> [!EXAMPLE]
> If we wanted a new array containing only the step counts, we could write:
-----------------------------------
| const steps = [];               |
|                                 |
| for (const record of records) { |
|   steps.push(record.steps);     |
| }                               |
-----------------------------------

JavaScript provides a method called map() to express this transformation more directly.

## map() - Transform every element
map() takes every element in an array, transforms it using a callback function, and returns a new array containing the transformed results.

Syntax:
-----------------------------------------
| const newArray = array.map(callback); |
-----------------------------------------

> [!EXAMPLE]
--------------------------------------------------------------
| const steps = [5000, 8000, 10000];                         |
|                                                            |
| const kilometers = steps.map(stepcount => stepcount/1250); |
| console.log(kilometers);                                   |
--------------------------------------------------------------
> Output:
---------------
| [4, 6.4, 8] |
---------------

** How it works conceptually:
-------------------------------
| 5000 → divide by 1250 → 4   |
|-----------------------------|
| 8000 → divide by 1250 → 6.4 |
|-----------------------------|
| 10000 → divide by 1250 → 8  |
|-----------------------------|
| New array : [4, 6.4, 8]     |
-------------------------------
The original array remains unchanged.

What does the callback receive?
A map() callback can receive three arguments:
------------------------------------------
| array.map((element, index, array) => { |
|   // transformation                    |
| });                                    |
------------------------------------------
- element - current element
- index - current index
- array - original array being processed

> [!NOTE]
> Usually, we only need the element.

*/

// ** Our first prediction exercise
// Before running this code, predict the output:

{
  const numbers = [2, 4, 6];
  const result = numbers.map((number) => number * 3);

  console.log(result);
  console.log(numbers);
}

// Also explain:
// Why are the two arrays different, and what would happen if we wrote number.map(...) without assigning the result to a variable?

/*
Answer here:
[6, 12, 18]
[2, 4, 6]

Because map() perform a transformation on an array and store that transformation values inside another array (result).
map() still creates and returns a new array. If we don't store or use the returned array, that result becomes unreferenced by our code and is eventually eligible for garbage collection.
*/

/*
## filter() - Select matching elements
filter() checks each element against a condition and returns a new array containing only element that pass the condition.

Syntax:
--------------------------------------------
| const newArray = array.filter(callback); |
--------------------------------------------

> [!EXAMPLE]
-------------------------------------------------------------------
| const steps = [5000, 8000, 12000, 4500, 15000];                 |
|                                                                 |
| const goalDays = steps.filter(stepCount => stepCount >= 10000); |
| console.log(goalDays);                                          |
-------------------------------------------------------------------
> Output:
------------------
| [12000, 15000] |
------------------

The callback returns a truthy or falsy result for each element.
- true → keep the element
- false → exclude the element

## map() vs filter()
--------------------------------------------------------------------------
| Method   | Purpose                 | Result                            |
|----------|-------------------------|-----------------------------------|
| map()    | Transform every element | New array, typically same length  |
|----------|-------------------------|-----------------------------------|
| filter() | Keep matching elements  | New array, same or shorter length |
--------------------------------------------------------------------------

> [!REMEMBER]
> map() changes the values in the resulting array.
> filter() decided which original values are included.
> Both creates a new array not a shallow copy.

*/

// Practice - Don't run it yet
// Using the following array:
{
  const records = [
    { day: 1, steps: 8500 },
    { day: 2, steps: 12000 },
    { day: 3, steps: 4500 },
    { day: 4, steps: 10000 },
  ];

  // Predict the results:
  // Exercise A - map()
  {
    const result = records.map((record) => record.steps);
  }
  // What will result contain?

  /*
  Answer here:
  [8500, 12000, 4500, 10000]
  */

  // Exercise B - filter()
  {
    const result = records.filter((record) => record.steps < 9000);
  }
  // Which records will remain?

  /*
  Answer here:
  [   
    { day: 1, steps: 8500 },
    { day: 3, steps: 4500 },
   ]
  */

  // Exercise C - combined()
  {
    const result = records
      .filter((record) => record.steps >= 10000)
      .map((record) => record.day);
  }
  // What will the final array contain?Explain the order of operations

  /*
  Answer here:
   [2, 4]

  It will first filter the array and search for records which is greater than or equal to 10000 then it will map that day inside the result 
  */
}
/*
## find() - Find the first matching element
Returns:
------------------------
| Element or undefined |
------------------------

find() searches an array and returns the first element that satisfies the condition.
-----------------------------------------------------------------
| const records = [                                             |
|   { day: 1, steps: 8500 },                                    |
|   { day: 2, steps: 12000 },                                   |
|   { day: 3, steps: 4500 },                                    |
|   { day: 4, steps: 10000 },                                   |
| ];                                                            |
|                                                               |
| const result = records.find(record => record.steps >= 10000); |
| console.log(result);                                          |
-----------------------------------------------------------------
Output:
-----------------------------
| { day : 2, steps: 12000 } |
-----------------------------

Even though Day 4 also matches, find() stops after the first match.

What if nothing matches?
----------------------------------------------------------------
| const result = records.find(record => record.steps > 20000); |
| console.log(result);                                         |
----------------------------------------------------------------
Output:
-------------
| undefined |
-------------

** find() vs filter()
-----------------------------------------------------------
| Method                 | Result                         |
|------------------------|--------------------------------|
| find()                 | First matching element         |
| filter()               | Array of all matching elements |
| find() with no match   | undefined                      |
| filter() with no match | []                             |
-----------------------------------------------------------

> [!IMPORTANT]
> find() returns just the single value of the first matching element, not an array.

> [!PRACTICAL]
> Use cases:
> - Find a user by ID
> - Find a product by SKU (Stock Keeping Unit)
> - Find the first day a fitness goal was achieved
> - Find a specific transaction

## some() - Does at least one element match?
Returns:
-----------
| Boolean |
-----------

some() checks whether at least one element satisfies a condition.
-------------------------------------------------------------------
| const steps = [4500, 7000, 12000, 8500];                        |
|                                                                 |
| const hasGoalDay = steps.some(stepCount => stepCount >= 10000); |
| console.log(hasGoalDay);                                        |
-------------------------------------------------------------------
Output:
--------
| true |
--------
Because one element, 12000, satisfies the condition.

If none match
-------------------------------------------------------------------
| const steps = [4500, 7000, 8500];                               |
|                                                                 |
| const hasGoalDay = steps.some(stepCount => stepCount >= 10000); |
| console.log(hasGoalDay);                                        |
-------------------------------------------------------------------
Output:
---------
| false |
---------

** Mental model
--------------------------------------------
| Does at least one day have 10,000 steps? |
| -------- -------- --------- --------     |
| | 4500 | | 7000 | | 12000 | | 8500 |     |
| -------- -------- --------- --------     |
|    ↓        ↓         ↓         ↓        |
|  false    false     true      false      |
|            --------------                |
|            | Yes → true |                |
|            --------------                |
--------------------------------------------
some() stops as soon as it finds a matching element.

> [!PRACTICAL]
> Use cases:
> - Does a cart contain an out-of-stock product?
> - Does a user have at least one admin permission?
> - Did the user achieve their goal on any day?
> - Does an array contain any invalid record?

## every() - Do all elements match?
Returns:
-----------
| Boolean |
-----------

every() checks whether all elements satisfy a condition.
---------------------------------------------------------------------
| const steps = [12000, 15000, 11000, 13000];                       |
|                                                                   |
| const allGoalDays = steps.every(stepCount => stepCount >= 10000); |
| console.log(allGoalDays);                                         |
---------------------------------------------------------------------
Output:
--------
| true |
--------
Every element meets the condition.

If even one fails
---------------------------------------------------------------------
| const steps = [12000, 15000, 8000, 13000];                        |
|                                                                   |
| const allGoalDays = steps.every(stepCount => stepCount >= 10000); |
| console.log(allGoalDays);                                         |
---------------------------------------------------------------------
Output:
---------
| false |
---------
Because 8000 is below the target.

every() stops as soon as it finds an element that fails the condition.

** Important edge cases
--------------------------------------------
| [].every(value => value > 10);  // true  |
| [].some(value => value > 10);   // false |
--------------------------------------------
This may seem strange, but it has a logical reason:
- every() asks whether any element violates the condition. In an empty array, none violate it, so the result is true.
- some() asks whether any element satisfies the condition. An empty array has no elements, so the result is false.

These are useful edge cases to understand, especially when working with data validation.

## Comparison table
-------------------------------------------------------------------------
| Method   | Question                            | Returns              |
|----------|-------------------------------------|----------------------|
| map()    | What should each element become?    | New array            |
|----------|-------------------------------------|----------------------|
| filter() | Which elements should remain?       | New array            |
|----------|-------------------------------------|----------------------|
| find()   | What is the first matching element? | Element or undefined |
|----------|-------------------------------------|----------------------|
| some()   | Does at least one element match?    | Boolean              |
|----------|-------------------------------------|----------------------|
| every()  | Do all elements match?              | Boolean              |
-------------------------------------------------------------------------

*/

// Understanding assessment
// Try these without running the code first
{
  const records = [
    { day: 1, steps: 8500 },
    { day: 2, steps: 12000 },
    { day: 3, steps: 4500 },
    { day: 4, steps: 10000 },
  ];

  // Exercise 1 - find()
  {
    const result = records.find((record) => record.steps > 10000);
  }
  // What does result contain?

  /*
  Answer here:
  { day: 2, steps: 12000}
  */

  // Exercise 2 - some()
  {
    const result = records.some((record) => record.steps < 5000);
  }
  // What is the result, and why?

  /*
  Answer here:
  true 
  Because on Day 3, steps are 4500 which is less than 5000, and some() returns true when a single element satisfies the condition. 
  */

  // Exercise 3 - every()
  {
    const result = records.every((record) => record.steps >= 4000);
  }
  // What is the result, and why?

  /*
  Answer here:
  true
  Because every() checks for a element which violates the condition, if any one violates it return false but in this case every one satisfies it so its true.
  */

  // Exercise 4 - every()
  {
    const result = records.every((record) => record.steps >= 10000);
  }
  // What is the result, and why?

  /*
  Answer here:
  false
  On this condition, two elements violate the condition so it return false.
  */

  // Exercise 5 - Choose the correct method
  // You need to determine whether a list of users contains at least one user who is an administrator.
  // Would you use map(), filter(), find(), some(), or every()? Explain your choice.

  /*
  Answer here:
  We can use some() for checking if atleast one of them is administrator.
  */

  // Exercise 6 - Engineering judgement
  // You need to retrieve all fitness records where the user achieved at least 10,000 steps, then create a new array containing only their day numbers.
  // Which two methods would you combine, and in what order?
  /*
  Answer here:
  filter().map()
  */
}
