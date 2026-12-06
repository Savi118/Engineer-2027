/*
-------------------------
# if...else and else if |
-------------------------

An if statement alone only tells the program what to do when a condition is true.

What if we also want to do something when the condition is false?
That's where else comes in.

## The if...else statement
-----------------------------------------------
| const steps = 8000;                         |
|                                             |
| if (steps >= 10000) {                       |
|   console.log("Daily goal completed!");     |
| } else {                                    |
|   console.log("Daily goal not completed!"); |
| }                                           |
-----------------------------------------------
Exactly one of these blocks executes.
- If the condition is truthy, the if block executes.
- Otherwise, the else block executes.

** Execution flow
------------------------------------------------------------
|                     ------------------                   |
|                     | steps >= 10000 |                   |
|                     ------------------                   |
|                              ↓                           |
|                    -------------------                   |
|                    | Condition true? |                   |
|                    -------------------                   |
|                     ↓               ↓                    |
|                   True            False                  |  
|                     ↓               ↓                    |
| -------------------------- ----------------------------- |
| | Print "Goal completed" | | Print "Goal not completed"| |
| -------------------------- ----------------------------- |
------------------------------------------------------------

## The else if statement
Now imagine we want three possible outcomes:
- Below 5000 steps: low activity.
- Between 5000 and 9999: moderate activity.
- 10000 or more: goal achieved.

We could write:
----------------------------------------
| const steps = 7500;                  |
|                                      |
| if (steps >= 10000) {                |
|   console.log("Goal achieved!");     |
| } else if (steps >= 5000) {          |
|   console.log("Moderate activity."); |
| } else {                             |
|   console.log("Low activity.");      |
| }                                    |
----------------------------------------
JavaScript checks conditions from top to bottom.

The first condition is false.
The second condition is true.
So the second block executes, and JavaScript skips the remaining branches.

> [!REMEMBER]
> JavaScript evaluates each else if condition only when all preceding conditions in that chain were falsy.

> [!IMPORTANT]
> Order matters
> Consider this incorrect ordering:
----------------------------------------
| const steps = 12000;                 |
|                                      |
| if (steps >= 5000) {                 |
|   console.log("Moderate activity."); |
| } else if (steps >= 10000) {         |
|   console.log("Goal achieved!");     |
| }                                    |
----------------------------------------
> What happens?
> The first condition is already true, so JavaScript never checks the second condition.
> The user gets the wrong classification.
> This is why more specific or higher-threshold conditions often need to be checked first.

> [!NOTE]
> Arrange conditions according to the intended priority and ensure earlier conditions don't unintentionally capture values meant for later branches.

## Multiple else if branches
Only the first matching branch executes.
We can have multiple else if branches, but an else branch is optional and can appear only once at the end.
---------------------------------------
| const score = 85;                   |
|                                     |
| if (score >= 90) {                  |
|   console.log("Excellent");         |
| } else if (score >= 75) {           |
|   console.log("Good");              |
| } else if (score >= 50) {           |
|   console.log("Average");           |
| } else {                            |
|   console.log("Needs Improvement"); |
| }                                   |
---------------------------------------

## Independent conditions vs an else if chain
This distinction is important.

Independent if statements:
---------------------------------
| const age = 22;               |
|                               |
| if (age >= 18) {              |
|   console.log("Adult");       |
| }                             |
|                               |
| if (age >= 21) {              |
|   console.log("At least 21"); |
| }                             |
---------------------------------
Both blocks execute.

An if....else if chain:
---------------------------------
| const age = 22;               |
|                               |
| if (age >= 18) {              |
|   console.log("Adult");       |
| } else if (age >= 21) {       |
|   console.log("At least 21"); |
| }                             |
---------------------------------
Only the first matching block executes.
The second condition is never checked because the first is already true.

> [!ENGINEERING]
> Use independent if statements when multiple actions may all be required.
> Use else if when choosing between manually exclusive alternatives.

*/
