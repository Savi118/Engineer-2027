/*
--------------------------
# Try, Catch and Finally |
--------------------------

## Why do we need exception handling?
Consider:
------------------------------------
| function getUserName(user) {     |
|   return user.name;              |
| }                                |
|                                  |
| const user = null;               |
|                                  |
| console.log("Program started");  |
|                                  |
| const name = getUserName(user);  |
|                                  |
| console.log(name);               |
| console.log("Program finished"); |
------------------------------------
When getUserName(user) executes, JavaScript throws a TypeError.

The remaining statement in the same execution path are skipped unless the exception is handled.
This is where try...catch becomes useful.

## The try block
The try block contains code that might throw an exception.
-----------------------------
| try {                     |
|   const user = null;      |
|   console.log(user.name); |
| }                         |
-----------------------------
However, this alone doesn't handle the exception.

## The catch block
The catch block executes when an exception is thrown from the associated try block.
-------------------------------------------
| try {                                   |
|   const user = null;                    |
|   console.log(user.name);               |
| } catch (error) {                       |
|   console.log("Something went wrong."); |
|   console.log(error.message);           |
| }                                       |
-------------------------------------------

Execution flow:
-------------------------------------
|               ---------           |
|               | Start |           |
|               ---------           |
|                   ↓               |
|       ----------------------      |
|       |     try block      |      |
|       | Execute risky code |      |
|       ----------------------      |
|                  ↓                |
| ----------------  --------------- |
| | No exception |  |  Exception  | |
| |  Skip catch  |  | Enter catch | |
| ----------------  --------------- |
|                  ↓                |
|          Continue execution       |
-------------------------------------

## The finally block
The finally block executes after the try and catch flow, whether an exception occurred or not.
------------------------------------------
| try {                                  |
|   console.log("Processing started");   |
|                                        |
|   const result = 10 / 2;               |
|   console.log(result);                 |
| } catch (error) {                      |
|   console.log(error.message);          |
| } finally {                            |
|   console.log("Processing completed"); |
| }                                      |
------------------------------------------
Output:
------------------------
| Processing started   |
| 5                    |
| Processing completed |
------------------------

Now consider:
---------------------------------------
| try {                               |
|   const user = null;                |
|   console.log(user.name);           |
| } catch (error) {                   |
|   console.log(error.name);          |
| } finally {                         |
|   console.log("Cleanup completed"); |
| }                                   |
---------------------------------------
Output:
---------------------
| TypeError         |
| Cleanup completed |
---------------------

## When is finally useful?
Common applications include:
- Releasing resources.
- Closing database connections.
- Cleaning up temporary state.
- Releasing locks.
- Resetting loading indicators.

> [!IMPORTANT]
> finally is not exclusively for errors.
> It runs after normal completion too.

> [!REMEMBER]
> There are unusual control-flow cases, such as a return inside finally.
> That can override an earlier return or exception.
> Avoid using that behavior in ordinary application code.

*/

// Exercise
// Predict the output of these examples
// Write the exact output in order and explain why.

// A.
{
  try {
    console.log("A");
    const result = 10 / 2;
    console.log(result);
  } catch (error) {
    console.log("B");
  } finally {
    console.log("C");
  }
}

/*
Answer here :
A
5
C

Simple order execution first log A, second log result, and in the last finally log C. Catch didn't executed because try block is not an exception. 
*/

// B.
{
  try {
    console.log("Start");
    const user = null;
    console.log(user.name);
    console.log("End");
  } catch (error) {
    console.log(error.name);
  } finally {
    console.log("Cleanup");
  }
}

/*
Answer here :
Start
TypeError
Cleanup

First try block log 'Start' then it encounter a error in second log so it goes to catch block logged 'TypeError' and then finally block log Cleanup 
*/

// C.
{
  function test() {
    try {
      return "Returned from try";
    } finally {
      console.log("Finally executed");
    }
  }

  console.log(test());
}

/*
Answer here :
Finally executed
Returned from try

Because first it return a string and then finally logged 'Finally executed' then the return string logged by outer log "Returned from try"
*/

// D.
{
  try {
    console.log("First");

    try {
      const value = null;
      console.log(value.length);
    } catch (error) {
      console.log("Inner catch");
    }

    console.log("Last");
  } catch (error) {
    console.log("Outer catch");
  }
}

/*
Answer here :
First
Inner catch
Last

First outer try started with the log 'First' then inner try execution start it catches a error so catch block executed 'Inner catch' and then first try executed Last Outer catch block skipped because outer try didn't encounter any error.
*/

// E
{
  function processData() {
    try {
      console.log("Processing");

      const data = null;
      console.log(data.length);

      return "Success";
    } catch (error) {
      console.log("Error handled");
      return "Failed";
    } finally {
      console.log("Cleanup completed");
    }
  }

  const result = processData();
  console.log(result);
}
// Predict the exact output and explain:

/*
Answer here :
Processing
Error handled
Cleanup completed
Failed
*/

// 1. Why "Success" is never returned.
// - Because in try block second log encountered an error so it goes direct to catch block so returning success skipped

// 2. Why finally still executes.
// - It doesn't matter which block executes try or catch after than finally is still going to execute.

// 3. Whether finally changes the returned value.
// - In this case it not change the returned value but yeah if we add a return value inside finally doesn't matter which block if or catch returns at the end finally values returned and bind with variable or logged.
