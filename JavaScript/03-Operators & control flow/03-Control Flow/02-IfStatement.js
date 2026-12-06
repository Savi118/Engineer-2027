/*
--------------------
# The if Statement |
--------------------

## What is if?
An if statement executes a block of code when its condition is truthy.

Syntax:
-----------------------------------------------
| if (condition) {                            |
|   // Code executes when condition is truthy |
| }                                           |
-----------------------------------------------

> [!EXAMPLE]
---------------------------------------
| const age = 22;                     |
| if (age >= 18) {                    |
|   console.log("You are an adult."); |
| }                                   |
---------------------------------------
> JavaScript evaluates:
-------------
| age >= 18 |
-------------
> The result is true, so the code inside the block executes.

## How does it work?
Let's trace the execution.
-------------------------------------
| --------------------------------- |
| | Evaluate condition: age >= 18 | |
| --------------------------------- |
|               ↓                   |
| -------------------------         |
| | Is the result truthy? |         |
| -------------------------         |
|    ↓              ↓               |
|   Yes             No              |
|    ↓              ↓               |
| ------------   ------------       |
| | Execute  |   | Skip     |       |
| | if block |   | if block |       |
| ------------   ------------       |
|      Continue execution           |
-------------------------------------

## Conditions don't have to be Boolean values
------------------------------
| if (1) {                   |
|   console.log("Executed"); |
| }                          |
------------------------------
This executes because 1 is truthy.

Similarly:
------------------------------
| if ("hello") {             |
|   console.log("Executed"); |
| }                          |
------------------------------
This also executes.

And:
------------------------------
| if (0) {                   |
|   console.log("Executed"); |
| }                          |
------------------------------
This does not execute because 0 is falsy.

> [!IMPORTANT]
> JavaScript doesn't require the condition to literally contain true or false.
> It evaluates the condition using Boolean conversion rules.

## Code blocks and curly braces
Consider:
------------------------------
| if (age >= 18) {           |
|   console.log("Adult");    |
|   console.log("Eligible"); |
| }                          |
------------------------------
The curly braces create a block containing the statements controlled by the if.

For modern JavaScript code, use braces even when there is only one statement.
Avoid:
--------------------------
| if (age >= 18)         |
|  console.log("Adult"); |
--------------------------
Prefer:
---------------------------
| if (age >= 18) {        |
|   console.log("Adult"); |
| }                       |
---------------------------
This improves readability and prevents common mistakes when code is modified later.

*/
