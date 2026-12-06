/*
-----------------------------
# Expressions vs Statements |
-----------------------------

## What is an expression?
An expression is a piece of code that can be evaluated to produce a value.
-----------
| 10 + 20 |
-----------
Produces 30.

-------------
| age >= 18 |
-------------
Produces either true or false.

----------------------
| "Hello" + " World" |
----------------------
Produces "Hello World".

---------------
| user.weight |
---------------
Produces a value of the weight property.

------------------------------
| isPremium && accountActive |
------------------------------
Produces a value based on logical evaluation.

Expressions can be simple or complex.
-------------------------------------
| const result = (10 + 20) * 3 - 5; |
-------------------------------------
The right side is a complex expressions that ultimately produces a value.

## What is a statement?
A statement is an instruction that performs an action.

Variable declaration statement.
-----------------
| let age = 20; |
-----------------

Assignment statement.
-------------
| age = 25; |
-------------

Expression statement - an expression used as an instruction.
---------------------
| console.log(age); |
---------------------

Conditional Statement
---------------------------
| if (age >= 18) {        |
|   console.log("Adult"); |
| }                       |
---------------------------

## Expression can exist inside statements.
This entire line is a declaration statement.
---------------------------
| const total = 100 + 50; |
---------------------------
Inside it:
-------------
| 100 + 50; |
-------------
is an expression.

This distinction becomes very important as code becomes more complex.

Consider:
----------------------------------------------
| const isEligible = age >= 18 && isPremium; |
----------------------------------------------
- age >= 18 → expression.
- isPremium → expression.
- age >= 18 && isPremium → expression.
- const isEligible = ... → declaration statement.

The expression produces a value. The statement performs an instruction using that value.

*/