/*
-----------------------------------
# Scope Chain and Variable Lookup |
-----------------------------------

## What if a variable isn't in the current scope?
JavaScript doesn't immediately give up when it cannot find a variable in the current scope.

It searches outward through the surrounding lexical scopes.
This process is called scope-chain lookup.
----------------------------------
| const appName = "Fit-Premium"; |
|                                |
| function showApp() {           |
|   const message = "Welcome";   |
|   function showMessage() {     |
|     console.log(message);      |
|     console.log(appName);      |
|   }                            |
|                                |
|   showMessage();               |
| }                              |
|                                |
| showApp();                     |
----------------------------------
The inner function can access:
- message, declared in the outer function.
- appName, declared in the surrounding outer scope.

It does not need to redeclare those variables.

## How lookup works
Conceptually, when JavaScript encounters:
-------------------------
| console.log(message); |
-------------------------
It looks for message in the current lexical environment.
If it doesn't find it, it searches the next enclosing lexical environment.
It continues outward until it finds the binding or reaches the outermost environment.
If no binding is found, it throws a ReferenceError.
-----------------------------------------------------
|                 ---------------                   |
|                 | Outer scope |                   |
|                 |   appName   |                   |
|                 ---------------                   |
|                       ↓ Nested inside             |
|               ------------------                  |
|               | Function scope |                  |
|               |    message     |                  |
|               ------------------                  |
|                       ↓ Nested inside             |
| ------------------------------------------------- |
| |             Inner function scope              | |
| | can access its own binding and outer bindings | |
| ------------------------------------------------- |
-----------------------------------------------------

## Shadowing
A variable declared in an inner scope can have the same number as an outer variable.
-------------------------------
| const name = "Savi";        |
|                             |
| function show() {           |
|   const name = "Developer"; |
|   console.log(name);        |
| }                           |
|                             |
| show();                     |
| console.log(name);          |
-------------------------------
Output:
-------------
| Developer |
| Savi      |
-------------
The inner name shadows the outer name inside the function.
It does not modify the outer variable.
This behavior is called variable shadowing.

*/

// Exercise
// Predict the output

const value = 10;

function outer() {
  const value = 20;

  function inner() {
    const value = 30;
    console.log(value);
  }

  inner();
  console.log(value);
}

outer();
console.log(value);

/*
Answer here :
30
20
10
*/
