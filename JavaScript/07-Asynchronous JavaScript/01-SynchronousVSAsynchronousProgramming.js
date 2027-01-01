/*
-------------------------------------------
# Synchronous vs Asynchronous Programming |
-------------------------------------------

Understand how JavaScript coordinates operations that take time without blocking the main execution thread.

## First, understand the problem
Imagine building a fitness application.

A user opens the dashboard. 
Our application needs to:
1. Retrieve the user's profile.
2. Retrieve their workout history.
3. Retrieve their nutrition records.
4. Calculate their fitness statistics.
5. Display the dashboard.

Some operation take very little time.
Others involve waiting for a database or network response.

Here's the important question:
Should JavaScript stop everything and wait whenever an operation takes time?

To answer that, we need two fundamental execution model.

## Synchronous programming
Synchronous programming follows an ordered execution model.

> [!EXAMPLE]
--------------------------
| console.log("Task 1"); |
|                        |
| console.log("Task 2"); |
|                        |
| console.log("Task 3"); |
--------------------------
> Output:
----------
| Task 1 |
| Task 2 |
| Task 3 |
----------

The execution sequence is straightforward:
------------------------------------------
| Synchronous execution                  |
| 1  Execute Task 1.                     |
| 2  Finish Task 1, then execute Task 2. |
| 3  Finish Task 2, then execute Task 3. |
|                                        |
| Sequential execution                   |
------------------------------------------
The next statement cannot execute until the current synchronous operation finishes.

## Asynchronous programming
Asynchronous programming allows an operation to be initiated without requiring the rest of the program to wait for its completion.

Consider:
------------------------------------------------
| console.log("Start");                        |
|                                              |
| setTimeout(() => {                           |
|   console.log("Database response received"); |
| }, 2000);                                    |
|                                              |
| console.log("End");                          |
------------------------------------------------
Expected output:
------------------------------
| Start                      |
| End                        |
| Database response received |
------------------------------
Why?

Because setTimeout() schedules a callback to run later. 
It doesn't stop the following synchronous statements from executing.
---------------------------------------------------------------------------
| Conceptual execution timeline                                           |
|                                                                         |
| 1 Start                                                                 |
| | JavaScript executes the first statement.                              |
| |                                                                       |
| 2 Schedule callback                                                     |
| | The timer is registered with the runtime environment.                 |
| |                                                                       |
| 3 End                                                                   |
| | JavaScript continues executing synchronous code.                      |
| |                                                                       |
| 4 Callback becomes eligible                                             |
|   After the timer expires, its callback can be scheduled for execution. |
---------------------------------------------------------------------------

> [!IMPORTANT]
> Two seconds is the minimum timer delay, not a guarantee that the callback executes at exactly two seconds.

## Important distinction
Asynchronous does not mean JavaScript executes every operation simultaneously.

JavaScript's main execution thread still executes JavaScript callbacks one at a time.

Asynchronous programming is about coordinating operations and handling their completion without unnecessarily blocking synchronous execution.

*/

// Exercise
// Don't execute this code yet. Predict the output
{
  console.log("A");

  setTimeout(() => {
    console.log("B");
  }, 0);

  console.log("C");

  setTimeout(() => {
    console.log("D");
  }, 0);

  console.log("E");
}

/*
Answer these questions:

1. What is the exact output order?
- Exact output order:
-----
| A |
| C |
| E |
| B |
| D |
-----

2. Why doesn't B necessarily execute immediately when its timer is set to 0?
- Because first setTimeout takes minimum time to execute it's function which is set to be minimum 0 sec but it's doesn't mean it would be execute immidiately first it would execute synchronous one in the line then goes to the setTimeout execution.

3. Does setTimeout() execute the callback itself, or does it schedule the callback?
- It schedule the callback.

4. Is asynchronous programming the same thing as multithreading? Explain your reasoning.
- Asynchronous programming is not the same as multithreading. JavaScript callbacks on the main thread execute one at a time. However, asynchronous operations can be handled by the runtime or operating system while JavaScript continues executing other work. Their completion is coordinated through mechanisms such as the event loop.
*/
