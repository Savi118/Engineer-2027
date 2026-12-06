/*
------------------------------------
# Program Decomposition and Design |
------------------------------------

## The monolithic program problem

Imagine a fitness program that:
- Asks the user for their name.
- Collects 7 days of steps.
- Validates each input.
- Calculates totals.
- Calculates average.
- Counts goal days.
- Finds the maximum and minimum.
- Generates a report.
- Prints everything.

If all of that is written in one long block, it becomes difficult to understand, test, and modify.

Instead, divide it into responsibilities.
---------------------------------------------------
|      -------------------------------------      |
|      |     Fitness Progress Analyzer     |      |
|      | Main program coordinates the work |      |
|      -------------------------------------      |
|                        ↓                        |
|   --------------------   ---------------------  |
|   |  collectSteps()  |   |  calculateTotal() |  |
|   | Input collection |   | Total calculation |  |
|   --------------------   ---------------------  |
| ----------------------- ----------------------- |
| |  calculateAverage() | |   generateReport()  | |
| | Average calculation | | Report presentation | |
| ----------------------- ----------------------- |
---------------------------------------------------
Each function has a clearly defined responsibility.

## Don't over-engineer
A common beginner mistake is creating too many functions.

> [!EXAMPLE]
> Creating a separate function for every single arithmetic operation can make a small program harder to follow.

A good function should represent a meaningful unit of work.

Ask yourself:
- Does this logic have a clear responsibility?
- Is it reused or likely to be reused?
- Would separating it make the program easier to understand or test?
- Is the function doing too many unrelated things?

> [!REMEMBER]
> Good design is about meaningful boundaries, not maximizing the number of functions.

*/
