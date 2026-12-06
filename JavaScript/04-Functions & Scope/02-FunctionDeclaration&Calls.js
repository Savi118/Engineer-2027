/*
------------------------------------
# Functions Declarations and Calls |
------------------------------------

## Anatomy of a function
Consider:
--------------------------------------
| function calculateTotal() {        |
|    const price = 100;              |
|    const quantity = 3;             |
|    const total = price * quantity; |
|                                    |
|    console.log(total);             |
| }                                  |
--------------------------------------

Let's break it down.
------------------------------------------------------
| ------------  ------------------  ------ --------  |
| | function |  | calculateTotal |  | () | |      |  |
| ------------  ------------------  ------ --------  |
|      ↓                ↓              ↓        ↓    |
|   Keyword      Function name    Parameters  Body   |
|                                                    |
|       A declaration defines the function           |
------------------------------------------------------
-------------------------------
| function calculateTotal() { |
|   // Function body          | 
| }                           |
-------------------------------
- function - keyword used to declare a function.
- calculateTotal - indentifier, the function's name.
- () - parameter list; currently empty.
- {} - function body containing instructions.

## Calling a function
--------------------------------------
| function calculateTotal() {        |
|    const price = 100;              |
|    const quantity = 3;             |
|    const total = price * quantity; |
|                                    |
|    console.log(total);             |
| }                                  |
|                                    |
| calculateTotal();                  |
--------------------------------------
When the call happens, JavaScript executes the function body.
Think of a function call as a request to execute a particular unit of logic.

## A function can be called repeatedly
--------------------------------------
| function calculateTotal() {        |
|    const price = 100;              |
|    const quantity = 3;             |
|                                    |
|    console.log(price * quantity);  |
| }                                  |
|                                    |
| calculateTotal();                  |
| calculateTotal();                  |
--------------------------------------
Output:
-------
| 300 |
| 300 |
-------
The same function body executes twice.

> [!NOTE]
> Each call has its own execution context.
> We will explore what that means in scope and runtime mechanics later.

## Function declaration hoisting
Consider:
----------------------------
| greet();                 |
|                          |
| function greet() {       |
|   console.log("Hello!"); |
| }                        |
----------------------------
This works.

A function declaration is available before its textual position during execution because JavaScript processes declarations as part of its preparation of the execution environment.

This behavior is commonly called hoisting.

> [!IMPORTANT]
> But don't generalize it to all function forms. Function expressions assigned to variables have different behavior, which we will cover later.

*/

// Exercise
// Predict the output:
// Explain how many times the body executes and why.

{
  showMessage();

  function showMessage() {
    console.log("First");
    console.log("Second");
  }

  showMessage();
}

/*
First
Second
First
Second

The function body executes twice, because showMessage() is called twice.
Each call executes both console.log() statements in the function body.
During the preparation of the execution environment, JavaScript makes function declarations available by their name. Therefore, a function declared later in the same scope can be called before its textual declaration.
*/

{
  greet();

  function greet() {
    console.log("Hello");
  }

  function greet() {
    console.log("Goodbye");
  }

  greet();
}

/*
Goodbye
Goodbye

In this scope, the later function declaration takes precedence over the earlier one.
So both calls invoke the version that prints "Goodbye".
Key takeaway: Function declarations with the same name in the same scope can overwrite each other. Avoid duplicate function names in codebase.
*/
