/*
-----------------------
# Operator Precedence |
-----------------------

When an expression contains multiple operators, JavaScript must determine which operation happens first.
This is called operator precedence.

Consider
-----------------------------
| const result = 2 + 3 * 4; |
-----------------------------
Is the result:
- 20?
- 14?

JavaScript performs multiplication before addition.
Therefore:
---------------
| 2 + (3 * 4) |
---------------
Result:
------
| 14 |
------

## Common precedence order
------------------------------------------------------------------
| High | ()                | Grouping                            |
|------|-------------------|-------------------------------------|
|   ↓  | **                | Exponentiation                      |
|------|-------------------|-------------------------------------|
|   ↓  | !, unary+, unary- | Unary                               |
|------|-------------------|-------------------------------------|
|   ↓  | * , / , %         | Multiplication, division, remainder |
|------|-------------------|-------------------------------------|
|   ↓  | +, -              | Addition, subtraction               |
|------|-------------------|-------------------------------------|
|   ↓  | < , > , <=, >=    | Relational                          |
|------|-------------------|-------------------------------------|
|   ↓  | ===, !==          | Equality                            |
|------|-------------------|-------------------------------------|
|   ↓  | &&                | Logical AND                         |
|------|-------------------|-------------------------------------|
|   ↓  | ||                | Logical OR                          |
|------|-------------------|-------------------------------------|
|   ↓  | ?:                | Conditional operator                |
|------|-------------------|-------------------------------------|
| Low  | = , +=, etc.      | Assignment                          |
------------------------------------------------------------------
This is a simplified table for today's operators. 
Some operators share precedence, and associativity determines how operators of the same precedence are grouped.

## Multiplication vs addition
----------------------------------
| console.log(5 + 2 * 3);  // 11 |
----------------------------------

JavaScript evaluates:
----------------
| 5 + (2 * 3); |
----------------

If we want addition first:
------------------------------------
| console.log((5 + 2) * 3);  // 21 |
------------------------------------
Parentheses override the default precedence.

> [!REMEMBER]
> Use parentheses whenever they make your intention clearer.

## Multiple Operators
Division and multiplication have the same precedence, so they are evaluated left to right.
------------------------------------
| const result = 100 - 20 / 5 * 2; |
------------------------------------

Step 1:
--------------
| 20 / 5 = 4 |
--------------
Step 2:
-------------
| 4 * 2 = 8 |
-------------
Step 3:
----------------
| 100 - 8 = 92 |
----------------
Result:
------
| 92 |
------

## Logical Precedence
&& has higher precedence than ||.
------------------------------------------
| const result = true || false && false; |
------------------------------------------
JavaScript interprets it as:
----------------------------
| true || (false && false) |
----------------------------
Result:
--------
| true |
--------
But:
--------------------------------------------
| const result = (true || false) && false; |
--------------------------------------------
Result:
---------
| false |
---------
These parentheses change the logic.

> [!ENGINEERING]
> Don't make complicated conditions depend on readers remembering precedence.
> Prefer:
--------------------------------
| const canAccess =            |
|   (isPremium || isPublic) && | 
|   accountActive;             |
--------------------------------
> rather than:
-------------------------------------------------------------
| const canAccess = isPremium || isPublic && accountActive; |
-------------------------------------------------------------
> Even if the second one is technically correct for our intended logic, the first is much easier to understand.

## Assignment precedence
Assignment happens relatively late.
-------------------------------
| let result;                 |
| result = 10 + 20 * 2;       |
| console.log(result);  // 50 |
-------------------------------
JavaScript calculates the expression on the right and then assigns the resulting value.

** The general mental model:
1. Evaluate the right-hand expression.
2. Produce its result.
3. Assign that result to the left-hand variable.

*/

// Practice
// Predict without running:

console.log(10 + 5 * 2); // 20
console.log((10 + 5) * 2); // 30
console.log((100 / 5) * 2); // 40
console.log(10 + 20 / 2 - 3); // 17
console.log(true || (false && false)); // true
console.log((true || false) && false); // false
