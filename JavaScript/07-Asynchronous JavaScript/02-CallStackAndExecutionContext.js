/*
------------------------------------
# Call Stack and Execution Context |
------------------------------------

## Why do we need a call stack?
Before understanding the event loop, we need to understand how JavaScript executes ordinary synchronous functions.

Consider:
-----------------------------
| function greet() {        |
|   console.log("Hello");   |
| }                         |
|                           |
| function start() {        |
|   greet();                |
|   console.log("Started"); |
| }                         |
|                           |
| start();                  |
-----------------------------
JavaScript needs to keep track of:
- Which function is currently executing.
- Which function called it.
- Where execution should continue after a function finishes.

This is where the call stack comes in.

## What is an execution context?
An execution context is the environment in which JavaScript evaluates and executes code.

It maintains information required for execution, including the relevant bindings and execution state.

At a conceptual level, we study three kinds:
1. Global execution context.
2. Function execution context.
3. Module execution context.

For now, focus on global and function execution contexts.

* Global execution context
- When JavaScript starts executing a script, it establishes a global execution context.

* Function execution context
- Whenever a function is invoked, JavaScript creates a new function execution context for that invocation.

Consider:
-------------------------------------
| const username = "Savi";          |
|                                   |
| function greet() {                |
|   const message = "Hello";        |
|   console.log(message, username); |
| }                                 |
|                                   |
| greet();                          |
-------------------------------------
When greet() executes, JavaScript creates a function execution context containing the local binding message, among other execution information.

It can also access username through the surrounding lexical environment.

## Where is the call stack?
The call stack is a last-in, first-out (LIFO) structure used to track active execution contexts.

> [!EXAMPLE]
> Nested function calls
--------------------------
| function first() {     |
|   second();            |
| }                      |
|                        |
| function second() {    |
|   third();             |
| }                      |
|                        |
| function third() {     |
|   console.log("Done"); |
| }                      |
|                        |
| first();               |
--------------------------
> Conceptual stack growth
> 1. Global context is active.
> 2. first() is called and its context is pushed.
> 3. second() is called and its context is pushed.
> 4. third() is called and its context is pushed.
> 5. third() finishes and is removed.
> 6. second() finishes, then first() finishes.
> Each completed function returns control to its caller.

## Stack overflow
What happens if a function keeps calling itself without a termination condition?
-----------------------
| function repeat() { |
|   repeat();         |
| }                   |
|                     |
| repeat();           |
-----------------------
Each invocation creates another execution context.

Eventually, the call stack exceeds its available capacity and JavaScript throws a RangeError: Maximum call stack size exceeded in typical engines.

This is called stack overflow.

*/

// Exercise - Predict the call stack
// Study this code:
{
  function alpha() {
    console.log("Alpha start");

    beta();

    console.log("Alpha end");
  }

  function beta() {
    console.log("Beta start");

    gamma();

    console.log("Beta end");
  }

  function gamma() {
    console.log("Gamma");
  }

  alpha();
}

/*
Answer these questions without executing the code:
1. What is the exact output order?
- Exact output order:
---------------
| Alpha start |
| Beta start  |
| Gamma       |
| Beta end    |
| Alpha end   |
---------------

2. When gamma() starts executing, which function contexts are active on the call stack?
- gamma()

3. Which function finishes first: gamma(), beta(), or alpha()?
- first - gamma(), then second - beta() , and in last alpha().  

4. After gamma() finishes, where does JavaScript continue execution?
- It continue execution inside beta() and after that it goes to alpha().

5. Explain why the call stack follows LIFO behavior.
- The call stack follows LIFO because a function must finish its current nested function call before resuming its own execution. The most recently invoked function is therefore the first to complete and return control to its caller.

*/
