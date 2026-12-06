/*
------------------------
# Arithmetic Operators |
------------------------

## What is an operator?
An operator is a symbol or keyword that tells JavaScript to perform an operation on one or more values.
----------
| 10 + 5 |
----------
Here:
- 10 → operand
- 5 → operand
- + → operator

The values on which an operator performs an operation are called operands.
--------------------------------------------
| Anatomy of an operation                  |
| -----------   ------------   ----------- |
| |    10   |   |     +    |   |    5    | |
| | Operand |   | Operator |   | Operand | | 
| -----------   ------------   ----------- |
|                     ↓                    |
|              ---------------             |
|              | 15 - Result |             |
|              ---------------             |
--------------------------------------------

An operator can work on one operand, two operands, or more depending on the operator.
-------------------------------------------
| -10    // Unary operator: one operand   |
| 10 + 5 // Binary operator: two operands |
-------------------------------------------

## Arithmetic operators
JavaScript provides the following main arithmetic operators.
---------------------------------------------------
| Operator | Name              | Example | Result |
|----------|-------------------|---------|--------|
| +        | Addition          | 10 + 5  | 15     |
| -        | Subtraction       | 10 - 5  | 5      |
| *        | Multiplication    | 10 * 5  | 50     |
| /        | Division          | 10 / 5  | 2      |
| %        | Remainder(Modulo) | 10 % 3  | 1      |
| **       | Exponentiation    | 2 ** 3  | 8      |
---------------------------------------------------

** Addition
-----------------------------------
| const price = 500;              |
| const delivery = 50;            |
|                                 |
| const total = price + delivery; |
| console.log(total); // 550      |
-----------------------------------
* JavaScript evaluates the addition and produces a new value.
* The expression itself doesn't change price or delivery.

** Subtraction
------------------------------------------------------
| const startingWeight = 100;                        |
| const currentWeight = 92;                          |
|                                                    |
| const weightLost = startingWeight - currentWeight; |
| console.log(weightLost); // 8                    |
------------------------------------------------------

** Multiplication
------------------------------------------------------------------
| const foodWeightInGrams = 250;                                 |
| const caloriesPer100g = 120;                                   |
|                                                                |
| const calories = (foodWeightInGrams / 100 ) * caloriesPer100g; |
| console.log(calories); // 300                                  |
------------------------------------------------------------------

** Division
--------------------------------------------------
| const totalCalories = 2400;                    |
| const meals = 4;                               |
|                                                |
| const caloriesPerMeal = totalCalories / meals; |
| console.log(caloriesPerMeal); // 600           |
--------------------------------------------------

## The remainder operator (%) or modulo operator
This operator returns the remainder after division.
-----------------------------
| console.log(10 % 3); // 1 |
| console.log(15 % 4); // 3 |
| console.log(20 % 5); // 0 |
-----------------------------

** Why is it useful?
* Checking whether a number is odd or even.
---------------------------------
| const number = 14;            |
| console.log(number % 2); // 0 |
---------------------------------
* Any integer divisible by 2 has remainder 0.
---------------------------------
| const number = 15;            |
| console.log(number % 2); // 1 |
---------------------------------
* This is a common technique used in programming, algorithms, loops, and scheduling.

## Exponentiation (**)
This operator raises a number to a power.
------------------------------
| console.log(2 ** 2); // 4  |
| console.log(2 ** 3); // 8  |
| console.log(3 ** 4); // 81 |
------------------------------

Mathematically:
-----------------------
| 2^3 = 2 x 2 x 2 = 8 |
-----------------------

In JavaScript:
--------------------------
| const result = 2 ** 3; |
--------------------------

> [!EXAMPLE]
> Calculating area when a square's side length is known: 
-----------------------------
| const side = 5;           |
| const area = side ** 2;   |
|                           |
| console.log(area);  // 25 |
-----------------------------

## Important behavior of the + operator
The + operator can perform addition or string concatenation, depending on the operands.
---------------------------------------------
| console.log(10 + 20);        // 30        |
| console.log("10" + "20");    // "1020"    |
| console.log("Age: " + 22 );  // "Age: 22" |
---------------------------------------------
Why?
Because + is overloaded for different operations.

When string concatenation is involved, JavaScript can convert the other operand into a string and combine them.
--------------------------------------
| console.log(10 + 20);    // 30     |
| console.log(10 + "20");  // "1020" |
| console.log(10 - "20");  // -10    |
| console.log(10 * "20");  // 200    |
--------------------------------------
Notice that subtraction and multiplication generally convert numeric strings to numbers, while addition can concatenate strings.

> [!REMEMBER]
> Never assume the operator produces the result you expect without considering the operand types.

## Division edge cases
JavaScript doesn't always throw a normal arithmetic error when dividing a number by zero.
---------------------------------------
| console.log(10 / 0);   // Infinity  |
| console.log(-10 / 0);  // -Infinity |
| console.log(0 / 0);    // NaN       |
---------------------------------------
NaN means Not a Number.

> [!REMEMBER]
> NaN is technically a value of type number.
> If a calculation is invalid, subsequent calculations involving that result may also become invalid.

## Floating-point precision
JavaScript's ordinary Number uses the IEEE 754 double-precision floating-point representation.

Because computer represents many decimal fractions approximately, this happens:
---------------------------
| console.log(0.1 + 0.2); | 
| // 0.30000000000000004  |
---------------------------

This is not a JavaScript-specific bug. It is a consequence of binary floating-point representation.

> [!REMEMBER]
> Integers within the safe integer range are represented precisely.
> Many decimal fractions cannot be represented exactly.
> Financial calculations require careful handling of precision.

> [!NOTE]
> A common approach when working with money is storing amounts as integer minor units (for example, paise rather than rupees), rather than relying on arbitrary decimal arithmetic.

*/

// ## Quick Practice
// Predict the output first before executing.
console.log(25 + 15);   // 40
console.log(100 - 37);  // 63
console.log(12 * 8);    // 96
console.log(144 / 12);  // 12
console.log(29 % 6);    // 5
console.log(4 ** 3);    // 64
 
console.log(10 + "5");  // 105
console.log("10" - 5);  // 5
console.log("10" * 5);  // 50
 
console.log(1 / 0);     // Infinity
console.log(0 / 0);     // NaN
console.log(0.1 + 0.2); // 0.30000000000000004