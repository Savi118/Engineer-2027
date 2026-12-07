/*
------------------------
# Arrays: Fundamentals |
------------------------

## What problem does an array solve?
Imagine we're building a fitness tracker.

We want to store daily step counts:
-----------------------
| const day1 = 8500;  |
| const day2 = 12000; |
| const day3 = 6500;  |
| const day4 = 10000; |
-----------------------
This works, but imagine tracking 365 days.

We'd need hundred of seperate variables, and writing logic to process all of them would be cumbersome.

> [!NOTE]
> Cumbersome - something difficult to handle, move, or manage because of size, weight, or complexity.

An array lets us represent a collection of related values under a single binding.
---------------------------------------------
| const steps = [8500, 12000, 6500, 10000]; |
---------------------------------------------
Now we have one collection that can be processed systematically.

> [!REMEMBER]
> An array is an ordered collection of elements accessed through numeric indexes.

## Understanding indexes
---------------------------------------------------
| ----------- ----------- ----------- ----------- |
| | Index 0 | | Index 1 | | Index 2 | | Index 3 | |
| |  8500   | |  12000  | |  6500   | |  10000  | |
| ----------- ----------- ----------- ----------- |
|      Array indexes start at zero, not one.      |
---------------------------------------------------

---------------------------------------------
| const steps = [8500, 12000, 6500, 10000]; |
|                                           | 
| console.log(steps[0]);  // 8500           |
| console.log(steps[1]);  // 12000          |
| console.log(steps[3]);  // 10000          |
---------------------------------------------
The first element has index 0.
The second element has index 1.
The final element has index length - 1.
--------------------------------------------------
| console.log(steps.length);  // 4               |
| console.log(steps[steps.length - 1]); // 10000 |
--------------------------------------------------

** Why zero-based indexing?
JavaScript arrays are objects with special behavior for indexed properties, and their indexing conventions align with common programming-language conventions.

One useful way to understand index i is that it represents an offset from the beginning of the collection:
- index 0 : offset zero
- index 1 : one position forward
- index 2 : two positions forward

> [!NOTE]
> This becomes useful when we study algorithms and memory representations.

## Reading vs changing elements
Reading an element does not modify the array.
--------------------------------------
| const steps = [8500, 12000, 6500]; |
|                                    |
| console.log(steps[1]);  // 12000   |
--------------------------------------

But:
---------------------
| steps[1] = 15000; |
---------------------

Now the array contains:
-----------------------
| [8500, 15000, 6500] |
-----------------------

And:
---------------------
| steps.push(9000); |
---------------------
Adds another element to the end.

> [!IMPORTANT]
> const prevents reassignment of the variable binding, but it does not prevent modification of the array itself.
------------------------------------------
| const steps = [1000, 2000];            |
| steps.push(3000);  // Valid            |
| // steps = [4000, 5000];  // TypeError |
------------------------------------------
> We'll investigate references and copying more deeply.

## Arrays are iterable data
One reason arrays are useful is that we can process their elements using loops.
---------------------------------------------
| const steps = [8500, 12000, 6500, 10000]; |
|                                           |
| let total = 0;                            |
|                                           |
| for (let i = 0; i < steps.length; i++) {  |
|   total += steps[i];                      |
| }                                         |
|                                           |
| console.log(total);                       |
---------------------------------------------
This is the same general pattern we used in our Fitness Progress Analyzer.

** The algorithm is:
1. Start with an initial result.
2. Visit each element.
3. Use the element to update the result.
4. Return or display the result.

> [!ENGINEERING]
> Arrays let us write algorithms that operate on a collection of any reasonable size without needing a new variable for every record.

*/

// Understanding check
// Try these without executing the code.

// Question 1
// What are the three outputs, and why?
{
  const values = [10, 20, 30, 40];
  console.log(values[2]);
  console.log(values.length);
  console.log(values[values.length - 1]);
}

/*
Answer here :
30
4
40

30 - In arrays index starts from 0 so the index 2 is the 3rd element of the array.
4 - .length return the total number of elements in an array so the total number is 4.
40 - mixing both concept to read a last element of an array that is 40.
[array.length - 1] always give the last element of an array. 
*/

// Question 2
// What does the array contain?
{
  const values = [5, 10, 15];
  values[1] = 50;
  values.push(20);

  console.log(values);
}

/*
Answer here :
[5, 50, 15, 20];

values[1] = 50 - change the value of 10 to 50.
values.push(20) - add a new element to the end of array.
*/

/*
Question 3
Explain in your own words:
Why is an array more useful than creating a seperate variable for every day's step count?
- Creating seperate variable for every day's step count is hard and hectic way to store data, and if we need to process that data it would become more hard. Using array is useful to store the same kind of data in a single place and it can be easily accessed and processed during processing data and presenting also.
*/
