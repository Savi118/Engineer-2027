/*
---------------------------
# return vs console.log() |
---------------------------

## Two different responsibilities
console.log() is a way to display information in the console.

return is a way for a function to provide a result to its caller.

-------------------------------
| function add(a,b) {         |
|   console.log(a + b);       |
| }                           |
| const result = add(10, 20); |
-------------------------------
The function prints 30, but result becomes undefined.

To display it:
------------------------
| console.log(result); |
------------------------

## Why this matters
Suppose we want to calculate the average steps over seven days, then decide whether the user has met their average goal.

A function that only prints the average doesn't give the program a value to compare.

A function that returns the average can be used in other calculations and decisions.

> [!ENGINEERING]
> Prefer returing computed results when other parts of the program need to use those results.
> Use logging for diagnostics or output presentation.

## A function can return different types
------------------------------------
| function isGoalAchieved(steps) { |
|   return steps >= 10000;         |
| }                                |
------------------------------------
This function returns a Boolean.

---------------------------------------
| function getActivityStatus(steps) { |
|   if (steps >= 10000) {             |
|     return "High activity";         |
|   }                                 |
|   return "Below goal";              |
| }                                   |
---------------------------------------
This function returns a string.

A function's return value is determined by what it returns during execution.
Good function design should make its intended return type clear and consistent.

*/
