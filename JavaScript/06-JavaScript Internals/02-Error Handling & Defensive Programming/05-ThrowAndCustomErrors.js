/*
---------------------------
# throw and Custom Errors |
---------------------------

So far, we've handled exceptions that JavaScript generated automatically.
But what happens when our own application detects an invalid condition.

> [!EXAMPLE]
> Consider a fitness application:
-------------------------------------------
| function calculateBMI(weight, height) { |
|   return weight / (height * height);    |
| }                                       |
-------------------------------------------
> What if someone provides:
------------------------
| calculateBMI(75, 0); |
------------------------
> The function executes, but produces Infinity.
> JavaScript doesn't know that height must be positive.
> That's an application-level rule.
> We need a way to explicitly signal that something is wrong.

## The throw statement
JavaScript provides throw to generate an exception deliberately.
--------------------------------------------
| throw new Error("Something went wrong"); |
--------------------------------------------

When JavaScript encounters throw:
- It creates or receive the thrown value.
- Normal execution of the current path stops.
- JavaScript searches for a suitable catch block.
- If none is found, the exception propagates to the caller and may become an uncaught exception.

> [!EXAMPLE]
-------------------------------------------------------------
| function calculateBMI(weight, height) {                   |
|   if (height <= 0) {                                      |
|     throw new Error("Height must be greater than zero."); |
|   }                                                       |
|                                                           |
|   return weight / (height * height);                      |
| }                                                         |
| try {                                                     |
|   console.log(calculateBMI(75, 0));                       |
| } catch (error) {                                         |
|   console.log(error.message);                             |
| }                                                         |
-------------------------------------------------------------
> Output:
-------------------------------------
| Height must be greater than zero. |
-------------------------------------

Notice the difference:
- throw creates an exception.
- try...catch handles an exception.

They serve different purposes.

## Why use new Error()?
We might see this:
--------------------------
| throw "Invalid input"; |
--------------------------
JavaScript allows throwing strings and other values.

However, this is discouraged:
-------------------------------------
| throw new Error("Invalid input"); |
-------------------------------------
Why?
An Error object provides useful properties:
---------------------------------------------
| const error = new Error("Invalid input"); |
|                                           |
| console.log(error.name)                   |
| console.log(error.message)                |
| console.log(error.stack)                  | 
---------------------------------------------
It also provides a standard error structure that tools and libraries understand.

> [!ENGINEERING]
> Prefer throwing Error objects rather than strings, number, or arbitrary values.

## Error propagation
Consider:
-----------------------------------------------------
| function validateAge(age) {                       |
|   if (age < 18) {                                 |
|     throw new Error("User must be at least 18."); |
|   }                                               |
|                                                   |
|   return true;                                    |
| }                                                 |
|                                                   |
| function registerUser(age) {                      |
|   console.log("Registration started");            |
|                                                   |
|   validateAge(age);                               |
|                                                   |
|   console.log("Registration completed");          |
| }                                                 |
|                                                   |
| try {                                             |
|   registerUser(16);                               |
| } catch (error) {                                 |
|   console.log(error.message);                     |
| }                                                 |
-----------------------------------------------------
Output:
-----------------------------
| Registration started      |
| User must be at least 18. |
-----------------------------

The exception originates in validateAge() but is handled by the outer catch.
This is called exception propagation.

The exception travels back through the calling function until a matching handler is found.

## Custom error classes
Sometimes a generic Error isn't descriptive enough.

Imagine our application has:
- Invalid user input.
- Authentication failures.
- Missing records.
- Database failures.

We may want to distinguish these categories.
JavaScript supports custom error classes.
-----------------------------------------
| class ValidationError extends Error { |
|   constructor(message) {              |
|     super(message);                   |
|     this.name = "ValidationError";    |
|   }                                   |
| }                                     |
-----------------------------------------

Usage:
--------------------------------------------------------------
| function validateWeight(weight) {                          |
|   if (weight <= 0) {                                       |
|     throw new ValidationError("Weight must be positive."); |
|   }                                                        |
|                                                            |
|   return true;                                             |
| }                                                          |
|                                                            |
| try {                                                      |
|   validateWeight(-10);                                     |
| } catch (error) {                                          |
|   console.log(error.name);                                 |
|   console.log(error.message);                              |
| }                                                          |
--------------------------------------------------------------
Output:
----------------------------
| ValidationError          |
| Weight must be positive. |
----------------------------

Here:
- class ValidationError extends Error creates a specialized error type.
- super(message) initializes the parent Error.
- this.name identifies the custom error category.

> [!IMPORTANT]
> Custom errors become useful when different errors require different handling behavior.
> Don't create a custom class for every possible message; use them when the distinction has real value.

*/

// Exercise
// Predict the exact output of these examples.

/* 
For each:
- Predict the exact output.
- Explain where the exception originates.
- Explain which catch handles it.
- For C, explain why both instanceof checks return true.
*/

// A
{
  function test() {
    console.log("One");
    throw new Error("Something failed");
    console.log("Two");
  }

  try {
    test();
  } catch (error) {
    console.log(error.name);
    console.log(error.message);
  }
}

/*
Answer here :
One
Error
Something Failed

try execute test() in first log prints 'One' then second line encounters an error then it goes to outer catch block and execute both log which prints'Error' and 'Something failed'.
*/

// B
{
  function first() {
    second();
  }

  function second() {
    throw new Error("Failure");
  }

  try {
    first();
  } catch (error) {
    console.log(error.message);
  }
}

/*
Answer here :
Failure

try execute first() in this function second() executed and it throws an error so it goes to outer catch block which executes log and print 'Failure'.
*/

// C
{
  class AgeError extends Error {
    constructor(message) {
      super(message);
      this.name = "AgeError";
    }
  }

  try {
    throw new AgeError("Age is invalid");
  } catch (error) {
    console.log(error instanceof Error);
    console.log(error instanceof AgeError);
    console.log(error.name);
  }
}

/*
Answer here :
true
true
AgeError

So first of all try throw a custom AgeError so catch block handles it and executes it's log , first two log prints true because it checks for that the error or object comes from a specific class or constructur function that's why it checking and giving a true result and then error name which we created in start using class so it's print 'AgeError'.
*/
