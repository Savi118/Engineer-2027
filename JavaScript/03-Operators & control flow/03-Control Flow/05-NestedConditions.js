/*
---------------------
# Nested Conditions |
---------------------

## What is a nested conditional?
A nested conditional is a conditional statement inside another conditional statement.
--------------------------------------------------
| const isLoggedIn = true;                       |
| const isPremium = true;                        |
|                                                |
| if (isLoggedIn) {                              |
|   console.log("User is logged in.");           |
|                                                |
|   if (isPremium) {                             |
|     console.log("Premium features unlocked."); |
|   }                                            |
| }                                              |
--------------------------------------------------
The inner condition is evaluated only if the outer condition is satisfied.

** Execution flow
--------------------------------
|     --------------           |
|     | isLoggedIn |           |
|     --------------           |
|       ↓         ↓            |
|     True      False          |
|       ↓         ↓            |
| ------------- -------------- |
| | Check     | | Skip inner | |
| | isPremium | | condition  | |
| ------------- -------------- |
|      ↓                       |
| ---------------------------  |
| | Unlock premium features |  |
| | if true                 |  |
| ---------------------------  |
--------------------------------

## Practical example - fitness eligibility
-----------------------------------------------------
| const weight = 90;                                |
| const isLoggedIn = true;                          |
|                                                   |
| if (isLoggedIn) {                                 |
|   if (weight > 0) {                               |
|     console.log("Weight information available."); |
|   } else {                                        |
|     console.log("Invalid weight");                |
|   }                                               |
| } else {                                          |
|   console.log("Please log in first.");            |
| }                                                 |
-----------------------------------------------------
This example has two decision levels:
- Is the user logged in?
- If logged in, is the weight positive?

## Nested conditions vs combined conditions
Sometimes nested conditions can be simplified.

Nested:
--------------------------------------
| if (isLoggedIn) {                  |
|   if (isPremium) {                 |
|     console.log("Premium access"); |
|   }                                |
| }                                  |
--------------------------------------

Combined:
------------------------------------
| if (isLoggedIn && isPremium) {   |
|   console.log("Premium access"); |
| }                                |
------------------------------------

> [!ENGINEERING]
> Both produce the same result for these particular conditions.
> Which one should we use?
> It depends on the structure and intention of the logic.
> - Use combined conditions when the checks form one clear requirement.
> - Use nesting when the second decision depends on a separate first decision or needs its own branches.

> [!REMEMBER]
> Excessive nesting can make code difficult to read.
> We'll study techniques such as early returns to improve this.

*/

// Implement a small program.
// Requirements:
// 1. Store a user's login status.
// 2. Store their membership status.
// 3. If they aren't logged in, print "Please log in."
// 4. If they're logged in but aren't premium, print "Upgrade your membership."
// 5. If they're logged in and premium, print "Premium access granted."

const isLoggedIn = true;
const isPremium = false;

if (isLoggedIn) {
  if (isPremium) {
    console.log("Premium access granted.");
  } else {
    console.log("Upgrade your membership.");
  }
} else {
  console.log("Please log in.");
}
