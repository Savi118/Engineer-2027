/*
-------------------------------------
# Callbacks and Callback-Based APIs |
-------------------------------------

## What is a callback?
A callback is a function passes to another function so that the receiving function can invoke it later or at a particular point in its execution.

> [!EXAMPLE]
> Synchronous example
------------------------------------------------
| function greet(name, callback) {             |
|   console.log(`Hello, ${name}`);             |
|                                              |
|   callback();                                |
| }                                            |
|                                              |
| function sayWelcome() {                      |
|   console.log("Welcome to the application"); |
| }                                            |
|                                              |
| greet("Savi", sayWelcome);                   |
------------------------------------------------
> Output:
------------------------------
| Hello, Savi                |
| Welcome to the application |
------------------------------
> Here:
> - sayWelcome is a function.
> - We pass it as an argument to greet.
> - greet invokes it using callback().

> [!IMPORTANT]
> A callback is not necessarily asynchronous.
> The example above is entirely synchronous.

## Asynchronous callbacks
Consider:
------------------------------------------
| console.log("Program started");        |
|                                        |
| setTimeout(() => {                     |
|   console.log("Processing completed"); |
| }, 1000);                              |
|                                        |
| console.log("Program finished");       |
------------------------------------------
The function passed the setTimeout is an asynchronous callback.
It is not executed immediately by setTimeout. It is scheduled for later execution.

## Why callbacks exist
Imagine a application retrieves fitness records.

We don't know exactly when the operation will finish.

A callback allows us to specify what should happen after the operation completes.

Conceptually:
--------------------------------------------
| function retrieveFitnessData(callback) { |
|   // Some asynchronous operation         |
|                                          |
|   // When data becomes available:        |
|   callback(data);                        |
| }                                        |
--------------------------------------------
This example illustrates the pattern, not a complete implementation.

## Callback parameters
Callback can receive values.
------------------------------------------
| function processData(data, callback) { |
|   const result = data * 2;             |
|                                        |
|   callback(result);                    |
| }                                      |
|                                        |
| processData(10, (value) => {           |
|   console.log(value);                  |
| });                                    |
------------------------------------------
Output:
------
| 20 |
------
The receiving function decides when and with what arguments to invoke the callback.

## A problem: Callback Hell
Consider the workflow:
1. Retrieve a user.
2. Retrieve that user's workouts.
3. Calculate workout statistics.
4. Save the statistics.

With deeply nested callbacks, code can become difficult to read and maintain.

This is commonly called callback hell.
---------------------------------------------
| getUser((user) => {                       |
|   getWorkouts(user.id, (workouts) => {    |
|     calculateStats(workouts, (stats) => { |
|       saveStats(stats, (result) => {      |
|         console.log(result);              |
|       });                                 |
|     });                                   |
|   });                                     |
| });                                       |
---------------------------------------------
This is one of the problems promises help address.

> [!REMEMBER]
> However, callbacks themselves are not inherently bad.
> They remain useful in many APIs and event driven systems.

*/
// Assessment
// Consider the code:
{
  function first(callback) {
    console.log("First");

    callback();
  }

  function second() {
    console.log("Second");
  }

  console.log("Start");

  first(second);

  console.log("End");
}

/*
Answer these questions:
1. What is the exact output order?
- Exaxt output order:
Start
First
Second
End

2. Is second() executing synchronously or asynchronously?
- second() executes synchronously.

3. Why is second passed without parentheses?
- It is becuase we are using function name as a argument and calling that function inside the first() with parentheses.

4. What would happen if we passed second() instead?
- JavaScript evaluates second() firstly and print second and and if second() doesn't return anything it ,then invoke first(undefined) and after printing first undefined() passed the error that callback is not a function.

5. Does the use of a callback automatically make a function asynchronous?
- No, it would not affect whether a function synchronous or asynchronous. Callback can be applied in both types without affecting their type.
*/
