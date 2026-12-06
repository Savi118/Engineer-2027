/*
----------------
# Control flow |
----------------

## Sequential execution
Consider the program:
----------------------------
| const name = "Savi";     |
| const age = 22;          |
|                          |
| console.log(name);       |
| console.log(age);        |
| console.log("Welcome!"); |
----------------------------
JavaScript executes the statements in order.

Conceptually:
-----------------------------
| ---------                 |
| | Start |                 |
| ---------                 |
|     ↓                     |
| ----------------          |
| | Declare name |          |
| ----------------          |
|     ↓                     |
| ---------------           |
| | Declare age |           |
| ---------------           |
|     ↓                     |
| ------------------------- |
| | Print welcome message | |
| ------------------------- |
|     ↓                     |
| -------                   |
| | End |                   |
| -------                   |
-----------------------------
This is straightforward, but real application need more flexibility.

Imagine a fitness application:
- If the user reaches their step goal, display a success message.
- If they haven't reached it, display the remaining steps.
- If they enter an invalid step count, display an error.

We need a way to execute different instructions depending on conditions.

## What is control flow?
Control flow describes the order in which instructions in a program are executed.

So far, we've mainly used sequential control flow.

Other forms include:
- Conditional execution → making decisions.
- Repetition → executing instruction multiple times.
- Function calls → transferring execution into functions and returning.

> [!NOTE]
> Function calls influence execution flow, but they aren't necessarily a decision or repetition mechanism.

## What is a condition?
A condition is an expression used to determine whether a particular execution path should be followed.
-------------------
| const age = 22; |
| age >= 18;      |
-------------------
This expression evaluates to:
--------
| true |
--------

> [!REMEMBER]
> Comparison expression produces Boolean values.
> Conditional statements use those results to decide what code should execute.
> But conditions don't always need comparison operators.
> A condition can evaluate to a non-Boolean value.
> JavaScript applies Boolean conversion when deciding whether to execute the branch.
> JavaScript evaluates the truthiness of the expression.
*/