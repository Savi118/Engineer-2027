/*
---------------------
# Logical Operators |
--------------------- 

## What is logical operator?
Comparison operators answer questions such as whether a number is greater than another number.
But real applications frequently require multiple conditions.

> [!EXAMPLE]
---------------------------------------------------
| A user can access the program if they have      |
| premium membership AND their account is active. |
---------------------------------------------------
> or:
-------------------------------------------------
| A user can access a free workout if they are  |
| premium OR the workout is publicly available. |
-------------------------------------------------
> Logical operators allow us to combine or modify Boolean conditions.

### Logical AND - (&&)
AND means both conditions must be true for the overall result to be true.
--------------------------------------
| Condition A | Condition B | A && B |
|-------------|-------------|--------|
| true        | true        | true   |
| true        | false       | false  |
| false       | true        | false  |
| false       | false       | false  |
--------------------------------------

> [!EXAMPLE]
-------------------------------------------------
| const isPremium = true;                       |
| const accountActive = true;                   |
| const canAccess = isPremium && accountActive; |
| console.log(canAccess);  // true              |
-------------------------------------------------
> If either condition is false, access is denied.
-------------------------------------------------
| const isPremium = true;                       |
| const accountActive = false;                  |
| const canAccess = isPremium && accountActive; |
| console.log(canAccess);  // false             |
-------------------------------------------------

** Conceptually: 
-------------------------------------
| AND logic                         |
|  -------------       -----------  |
|  | Premium ? |  AND  | Active? |  |
|  |   true    |   &&  |  true   |  |
|  -------------   ↓   -----------  |
|      -------------------------    |
|      | Access granted : true |    |
|      -------------------------    |
-------------------------------------

### Logical OR = (||)
OR means at least one condition must be true.
--------------------------------------
| Condition A | Condition B | A || B |
|-------------|-------------|--------|
| true        | true        | true   |
| true        | false       | true   |
| false       | true        | true   |
| false       | false       | false  |
--------------------------------------

> [!EXAMPLE]
> Either condition can grant access.
---------------------------------------------------
| const isPremium = false;                        |
| const isPublicWorkout = true;                   |
| const canAccess = isPremium && isPublicWorkout; |
| console.log(canAccess);  // true                |
---------------------------------------------------
> If both false:
---------------------------------------------------
| const isPremium = false;                        |
| const isPublicWorkout = false;                  |
| const canAccess = isPremium && isPublicWorkout; |
| console.log(canAccess);  // false               |
---------------------------------------------------


### Logical NOT - (!)
NOT reverses a Boolean value.
-------------------------------------
| const isActive = true;            |
| console.log(!isActive);  // false |
-------------------------------------
AND:
------------------------------------
| const isActive = false;          |
| console.log(!isActive);  // true |
------------------------------------

> [!EXAMPLE]
------------------------------------
| const isLoggedIn = false;        |
| const needsLogin = !isLoggedIn;  |
| console.log(needsLogin); // true |
------------------------------------
> The (!) operator is frequently used when checking the opposite condition.
------------------------------------
| if (!isLoggedIn) {               |
|   // Handle unauthenticated user |
| }                                |
------------------------------------

## Combining multiple conditions
Each expression produces a Boolean, and the logical operator combines the results.
----------------------------------
| const age = 22;                |
| const isPremium = true;        |
| const accountActive = true;    |
|                                |
| const canAccessProgram =       |
|   age >= 18 &&                 |
|   isPremium &&                 |
|   accountActive;               |
| console.log(canAccessProgram); |
----------------------------------
Another Example:
---------------------------------------------------------------
| const steps = 12000;                                        |
| const hasReachedGoal = steps >= 10000;                      |
| const isPremium = false;                                    | 
|                                                             |
| const shouldShowPremiumBadge = isPremium && hasReachedGoal; |
--------------------------------------------------------------- 
The badge requires both premium status and reaching the goal.

## Short-circuit evaluation
Logical operators do not always evaluate every operand.

### AND short-circuit
If the left operand of && is falsy, JavaScript already knows the entire AND expression cannot succeed.
So it skips the right side.
----------------------------------
| false && console.log("Hello"); |
----------------------------------
Nothing prints. Why?
Because:
---------------------
| false && anything |
---------------------
Evaluates to false without evaluating the right operand.
Will not produce a truthy result.
JavaScript doesn't need to evaluate the second operand to determine that.

Consider:
-----------------------------------------
| const isLoggedIn = false;             |
| isLoggedIn && console.log("Welcome"); |
-----------------------------------------
The message isn't printed.
If isLoggedIn were true, the second expression would execute.

### OR short-circuit
If the left operand of || is truthy, JavaScript already knows the OR expression is satisfied.
---------------------------------
| true || console.log("Hello"); |
---------------------------------
Nothing prints.
Because the first operand already satisfies the OR operation.

## A crucial detail
Logical operators returns a value, not necessarily Booleans.

This is something we often miss.
------------------------------------------------
| console.log(10 && 20);            // 20      |
| console.log(0 && 20);             // 0       |
|                                              |
| console.log("hello" || "world");  // "hello" |
| console.log("" || "world");       // "world" |
------------------------------------------------

** In JavaScript:
* && returns the first falsy operand it encounters, or the last operand if all are truthy.
* || returns the first truthy operand it encounters, or the last operand if all are falsy.

They don't necessarily return true or false.
This behavior is called short-circuit evaluation.

Example: default value
--------------------------------------------
| const username = "";                     |
| const displayName = username || "Guest"; |
| console.log(displayName);  // Guest      |
--------------------------------------------

Because username is an empty string, which is falsy, the OR operator evaluates and returns "Guest".

But this pattern has an important weakness:
------------------------------
| const age = 0;             |
| const result = age || 18;  |
| console.log(result); // 18 |
------------------------------

If 0 is a legitimate value, || treats it as falsy and replaces it.

## Logical operators vs bitwise operators
JavaScript also has operators like:
-----
| & |
| | |
| ^ |
| ~ |
-----
These are bitwise operators, which operate on binary representations of numbers.

They are not the same as:
------
| && |
| || |
| !  |
------

*/

// Few examples need to understand

console.log("hello" && 0 && "world"); // 0
// It evaluates from left to right and returns the first falsy value it encounters. If all values are truthy, it returns the last value.

console.log("" || 0 || "Guest"); // Guest
// It evaluates from left to right and returns the first truthy value it encounters. If all values are falsy, it returns the last value.

console.log(!"0"); // false
// It converts the value to a boolean and flips it.
// Even though the number 0 is falsy, "0" is a non-empty string, making it truthy. Flipping true gives false.

true || console.log("Executed"); // true
// Because the left side of || is already true, JavaScript knows the overall OR expression will be true no matter what is on the right.
// That's why console.log never printing.

console.log((5 > 3 && 10 < 5) || true); // true
/*
&& has higher precedence than || (just like multiplication happens before addition), so JavaScript groups it as (5 > 3 && 10 < 5) || true.
Step-by-step:
	1. 5 > 3 is true, and 10 < 5 is false.
	2. true && false evaluates to false.
	3. Finally, false || true evaluates to true.

*/
