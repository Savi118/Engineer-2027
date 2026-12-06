/*
----------------------------------
# Local, Global, and Block Scope |
----------------------------------

## What is scope?
Scope determines where a variable or identifier can be accessed in your code.

Consider:
------------------------
| const name = "Savi"; |
|                      |
| function greet() {   |
|   console.log(name); |
| }                    |
|                      |
| greet();             |
------------------------
The function can access name.

Now consider:
-------------------------------
| function greet() {          |
|   const message = "Hello!"; |
| }                           |
| console.log(message);       |
-------------------------------
This cause a ReferenceError.
Why?
Because message is declared inside the function body.
It is local to that function's scope and cannot be accessed from the outer code.

## Global scope
-------------------------------
| const appName = "Fit-Plus"; |
|                             |
| function showAppName() {    |
|   console.log(appName);     |
| }                           |
|                             |
| showAppName();              |
| console.log(appName);       |
-------------------------------
appName is declared in the outermost scope of this example.
It can be accessed from the function and from the surrounding code.

> [!BEGINNER_TIPS]
> Think of global and outer scope as a place where a variable is available to multiple parts of the program.
> Technically outer scope and global scope aren't always the same thing.

> [!IMPORTANT]
> In real JavaScript modules and browser environments, top-level declarations have environment-specific details.
> So avoid assuming every top-level variable is automatically a property of the global object.

## Function scope
--------------------------
| function calculate() { |
|   const total = 500;   |
|   console.log(total);  |
| }                      |
|                        |
| calculate();           |
--------------------------
total exists within the function's scope.

Each time the function executes, its local variables are created for that execution.
-------------------------------
| function calculate() {      |
|   const total = 500;        |
|   return total;             |
| }                           |
|                             |
| const first = calculate();  |
| const second = calculate(); |
-------------------------------
Both calls produce the same result, but they are separate functions executions.

## Block scope
let and const are block-scoped.

A block is commonly represented by curly braces:
-------------------------------------
| {                                 |
|   const message = "Inside block"; |
|   console.log(message);           |
| }                                 |
-------------------------------------
This works.
But:
-------------------------------------
| {                                 |
|   const message = "Inside block"; |
| }                                 |
| console.log(message);             |
-------------------------------------

## Scope inside conditionals
------------------------------
| if (true) {                |
|   const status = "Active"; |
|   console.log(status);     |
| }                          |
------------------------------
The variable status belongs to the block created by the if.
It isn't available outside the block.

## Scope inside loops
----------------------------------
| for (let i = 1; i <= 3; i++) { |
|   console.log(i)               |
| }                              |
| console.log(i);                |
----------------------------------
The final line throws a ReferenceError.
The let i declaration is scoped to the loop.

This helps prevent loop counters from accidentally interfering with other parts of a program.

## var behaves differently
----------------------------
| if (true) {              |
|   var message = "Hello"; |
| }                        |
| console.log(message);    |
----------------------------
This works in the usual non-module function/global context because var is not block-scoped.
It is function-scoped, or global scoped when declared at the top level of a classic script.

> [!NOTE]
> This is one reason modern JavaScript generally favors let and const.

## Scope comparison
--------------------------------------------------
| Declaration | Scope behavior                   |
|-------------|----------------------------------|
| let         | Block-scoped                     |
| const       | Block-scoped                     |
| var         | Function-scoped or global scoped |
--------------------------------------------------

> [!REMEMBER]
> const and let also differ in reassignment rules.

*/

// Exercise
// Predict the lines work and which throw a RefferenceError:
{
  const app = "Fitness App";

  function show() {
    const message = "Welcome";
    console.log(app);
    console.log(message);
  }

  show();

  console.log(app);
  console.log(message);
  //   Explain why each line behaves as it does
}

/* 
Answer here :

1. const app = "Fitness App";
- It declares a variable name app and fix its value to a string which is "Fitness App".

2. function show() { // function body }
- It declares a function name show and it store a chunk of instruction which we can use whenever we needed in program just by calling it show();

// Inside function body 
2a. const message = "Welcome";
- It declares a variable name message and fix its value "Welcome".

2b. console.log(app);
- It telling function to log the value of app inside console.

2c. console.log(message);
- It telling function to log the value of message inside console.

3. show();
- It calling the function so we can execute the instruction inside our program.

4. console.log(app);
- It telling function to log the value of app inside console.

5. console.log(message);
- It telling function to log the value of message inside console.
- Here is a catch message is defined inside the function's block so it cannot be accessed outside function.
 It gives the ReferenceError.
 The same thing doesn't happen with app because it declares in global scope so it can be accessed throughout the program.

*/
 