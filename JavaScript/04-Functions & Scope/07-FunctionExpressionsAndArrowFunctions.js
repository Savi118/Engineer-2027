/*
---------------------------------------------
# Functions Expressions and Arrow Functions |
---------------------------------------------

So far we've used function declarations.
JavaScript also allows functions to be treated as values.

## Function expressions
--------------------------------------------
| const calculateTotal = function (a, b) { |
|   return a + b;                          |
| };                                       |
--------------------------------------------
Here:
- A function is created.
- The function is assigned to a variable.
- The variable can be used to call the function.
---------------------------------------
| console.log(calculateTotal(10,20)); |
---------------------------------------
Output:
------
| 30 |
------

> [!REMEMBER]
> A function expression creates a function value, which can be assigned to a variable, passed to another function, or returned from a function.

> [!IMPORTANT]
> The function expression above is anonymous because the function itself doesn't have a name after the function keyword.
> The variable calculateTotal gives us a way to refer to it.

## Function declaration vs function expression
Declaration:
-----------------------------------
| function calculateTotal(a, b) { | 
|   return a + b;                 |
| }                               |
-----------------------------------
Expression:
--------------------------------------------
| const calculateTotal = function (a, b) { |
|   return a + b;                          |
| };                                       |
--------------------------------------------

Both can be called with:
---------------------------
| calculateTotal(10, 20); |
---------------------------
But their creation and hoisting behavior differ.

> [!REMEMBER]
> A function declaration can be called before its textual definition.
> A function expression assigned to a const cannot be called before the variable is initialized.
--------------------------------------------
| calculateTotal(10, 20);                  |
|                                          |
| const calculateTotal = function (a, b) { |
|   return a + b;                          |
| };                                       |
--------------------------------------------
> This throw a ReferenceError because the const binding is not initialized at the point of the call.

## Arrow functions
A arrow function is another way to define a function expression.
--------------------------------------
| const calculateTotal = (a, b) => { |
|   return a + b;                    |
| };                                 |
--------------------------------------
Calling it:
---------------------------
| calculateTotal(10, 20); |
---------------------------
Produces:
------
| 30 |
------

## Arrow function with implicit return
When the function body contains a single expression, we can omit the braces and return:
-------------------------------------------
| const calculateTotal = (a, b) => a + b; |
-------------------------------------------
This is called an implicit return.

Compare:
--------------------------------------
| const calculateTotal = (a, b) => { |
|   return a + b;                    |
| };                                 |
--------------------------------------
With:
-------------------------------------------
| const calculateTotal = (a, b) => a + b; |
-------------------------------------------
They both return the sum.

But this:
--------------------------------------
| const calculateTotal = (a, b) => { |
|   a + b;                           |
| };                                 |
--------------------------------------
returns undefined, because there is not explicit return.

## Arrow function syntax

No parameters:
--------------------------------
| const greet = () => "Hello"; |
--------------------------------
One parameter; parantheses are optional:
---------------------------------------------
| const square = number => number * number; |
---------------------------------------------
Multiple parameters; parentheses are required:
--------------------------------
| const add = (a, b) => a + b; |
--------------------------------
A block body with explicit return:
---------------------------------------
| const createUser = (name, age) => { |
|   return {                          |
|     name: name,                     |
|     age: age,                       |
|   };                                |
| };                                  |
---------------------------------------

> [!IMPORTANT]
> Arrow functions are not just shorter syntax.
> They differ from regular functions in their handling of this, arguments, and construction.

> [!NOTE]
> We'll study this and related mechanics later.
> For now, use arrow functions for straightforward calculations and callbacks.
> And function declarations for clearly named reusable units when appropriate.



*/
