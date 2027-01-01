/*
----------------------------
# Introduction to Promises |
----------------------------

We've already learned callbacks.
Now let's understand why promises were introduced and what problem they solve.

## The problem with callbacks
Imagine retrieving a user's fitness information.
------------------------
| Retrieve user        |
|           ↓          |
| Retrieve workouts    | 
|           ↓          |
| Calculate statistics |
|           ↓          |
| Save statistics      |
|           ↓          |
| Display result       |
------------------------
With callbacks, each operation might need to be nested inside another callback.

This can create:
- Deep nesting.
- Difficult error handling.
- Hard to follow execution flow.
- Difficult maintainance.

Promises provides a more structured way to represent the eventual outcome of an asynchronous operation.

## What is a Promise?
A Promise is a JavaScript object representing the eventual completion or failure of an asynchronous operation.

It represents a result that may not be available yet.

Think of requesting data from a server.
When we make the request, we don't immediately have the result.

Instead, we receive a Promise representing the operation.

Later, that Promise will either:
- Fulfill with a value.
- Reject with a reason.
---------------------------------------------------
| Promise lifecycle                               |
| ---------------------------------------------   |
| |                 Pending                   |   |
| | Initial state - operation hasn't settled. |   |
| ---------------------------------------------   |
| ----------------------- --------------------    |
| |     -------------   | |   ------------   |    |
| |     | Fulfilled |   | |   | Rejected |   |    |
| |     -------------   | |   ------------   |    |
| | Operation succeeded | | Operation failed |    |
| | with a value.       | | with a reason.   |    |
| ----------------------- --------------------    |
| Fulfilled and rejected are both settled states. |
| A settled Promise does not return to pending.   |
---------------------------------------------------

## Creating a Promise
JavaScript provides a built-in Promise constructor:

Consider:
--------------------------------------------------------
| const myPromise = new Promise((resolve, reject) => { |
|   // Asynchronous operation goes here                |
| });                                                  |
--------------------------------------------------------
Let's understand the two parameters.

* resolve
A function used to fulfill the Promise with a value.

* reject
A function used to reject the Promise with a reason.

> [!EXAMPLE]
--------------------------------------------------------
| const myPromise = new Promise((resolve, reject) => { |
|   const success = true;                              |
|                                                      |
|   if (success) {                                     |
|     resolve("Data retrieved successfully");          |
|   } else {                                           |
|     reject(new Error("Unable to retrieve data."));   |
|   }                                                  |
| });                                                  |
--------------------------------------------------------
Here, the Promise is fulfilled immediately because the executor runs synchronously and calls resolve().

> [!IMPORTANT]
> Creating a Promise does not automatically make the operation asynchronous.
> The executor function passed to new Promise() runs synchronously.

## Consuming a Promise
We use .then() to handle fulfillment and .catch() to handle rejection.
---------------------------------
| myPromise                     |
| .then((result) => {           |
|   console.log(result);        |
| })                            |
| .catch((error) => {           |
|   console.log(error.message); |
| });                           |
---------------------------------
Even though the Promise fulfilled immediately, its .then() callback runs asynchronously as a microtask.

*/
// Promise exercise
// Study this code without running it:
{
  console.log("A");

  const promise = new Promise((resolve, reject) => {
    console.log("B");

    resolve("C");

    console.log("D");
  });

  promise.then((result) => {
    console.log(result);
  });

  console.log("E");
}

/*
Answer these questions:
1. What is the exact output order?
- Exact output order:
A
B
D
E
C

2. Does the Promise executor execute synchronously or asynchronously?
- The Promise executor executes synchronously.

3. Does resolve("C") immediately execute the .then() callback?
- No .then() is microtask and in the code there are synchronous task in queue that's why .then() executes at last after execution of all synchronous execution.

4. Why does "D" appear even though resolve() has already been called?
- Calling resolve() does not terminate the executor function.
It changes the Promise's state, but the remaining synchronous statements in the executor continue executing.

5. At what point does the Promise become fulfilled?
- resolve("C") is the point where promise becomes fulfilled.
*/
