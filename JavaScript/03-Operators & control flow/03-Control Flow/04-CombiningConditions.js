/*
------------------------
# Combining Conditions |
------------------------

We have already understood:
- Comparison operators(>,<,>=,<=,==,===,!==,etc).
- Logical AND &&
- Logical OR ||
- Logical NOT !

Now we will try to combine them with conditional statements.

## Using AND
Suppose access to a premium workout requires:
- Premium membership
- An active account
-----------------------------------------------
| const isPremium = true;                     |
| const accountActive = true;                 |
|                                             |
| if (isPremium && accountActive) {           |
|   console.log("Premium workout unlocked."); |
| } else {                                    |
|   console.log("Access denied.")             |
| }                                           |
-----------------------------------------------
Both conditions must be true.

## Using OR
Suppose a workout is available if the user is either a premium member or the workout is publicly available.
----------------------------------------
| const isPremium = false;             |
| const isPublic = true;               |
|                                      |
| if (isPremium || isPublic) {         |
|   console.log("Workout available."); |
| }                                    |
----------------------------------------
At least one condition must be true.

## Using NOT
------------------------------------
| const isLoggedIn = false;        |
|                                  |
| if (!isLoggedIn) {               |
|   console.log("Please log in."); |
| }                                |
------------------------------------
The NOT operator reverses the Boolean meaning.

## Combining everything
-----------------------------------------------------
| const age = 22;                                   |
| const isPremium = true;                           |
| const accountActive = true;                       |
|                                                   |
| if (age >= 18 && isPremium && accountActive) {    |
|   console.log("You can access the program.")      |
| } else {                                          |
|   console.log("You cannot access the program.")   |
| }                                                 |
-----------------------------------------------------
This is a common pattern in application logic.

> [!ENGINEERING]
> As conditions become complex, use parentheses to communicate the intended logic.
--------------------------------
| const canAccess =            |
|   (isPremium && isPublic) && |
|   accountActive;             |
--------------------------------
> Don't make readers mentally reconstruct complicated precedence rules.

*/
