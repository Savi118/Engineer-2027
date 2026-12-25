/*
------------------------
# Understanding Errors |
------------------------

## What is an error?
An error is a condition in a program that prevents an operation from completing as intended.

Consider:
---------------------
| const age = 25;   |
| console.log(age); |
---------------------
This executes successfully.

Now consider:
---------------------------
| console.log(user.name); | 
---------------------------
What happen if user was never declared?
JavaScript cannot resolve the identifier user.
It produces a ReferenceError.

The important idea:
- A program doesn't always execute under the assumptions made by its programmer.

## Why do errors happen?
Consider these scenarios:
----------------------------------------------------
| Scenario                    | Problem            |
|-----------------------------|--------------------|
| User enters text instead    | Unexpected input   |
| of a number                 |                    |
|-----------------------------|--------------------|
| Application accesses a      | Invalid operation  |
| missing property on null    |                    |
|-----------------------------|--------------------|
| File doesn't exist          | External resource  |
|                             | failure            |
|-----------------------------|--------------------|
| Function receives an        | Contract violation |
| unexpected argument         |                    |
|-----------------------------|--------------------|
| Programmer writes incorrect | Logical mistake    |
| calculation logic           |                    |
----------------------------------------------------
Errors can originate from our code, user input, external systems, or the execution environment.

## Error vs failure
These concept are related but not identical.
- Error: An abnormal condition or problem.
- Failure: The program or operation does not deliver its intended result.

> [!EXAMPLE]
> A database connection error might cause a request to fail.
> But an application could catch that error and return a controlled response instead of crashing.

*/

// Exercise
// Predict the output or error for each example.
// Don't execute them yet.

// Question A
{
  const score = 90;
  console.log(score);
}

/*
Answer here :
90
*/

// Question B
{
  console.log(username);
}

/*
Answer here :
RefferenceError : username is not defined
*/

// Question C
{
  const user = null;
  console.log(user.name);
}

/*
Answer here :
TypeError: cannot read properties of null
*/

// Question D
{
  const result = "10" * 5;
  console.log(result);
}

/*
Answer here :
50
*/

// Question E

{
  function calculateAverage(total, count) {
    return total / count;
  }

  console.log(calculateAverage(100, 0));
}

/*
Answer here :
Infinity
*/
