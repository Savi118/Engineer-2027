/*
------------------------------
# Explicit Number Conversion |
------------------------------

JavaScript provides several ways to convert values into numbers.
The most important one for now is Number().

## Number()
It converts a value into its numeric representation where possible.
--------------------------------------------
| const value = "100";                     |
| const result = Number(value);            |
| console.log(result);         // 100      |
| console.log(typeof result);  // "number" |
--------------------------------------------

Some different inputs.
-----------------------------
| Input     | Number(input) |
|-----------|---------------|
| "100"     | 100           |
| "10.5"    | 10.5          |
| "0"       | 0             |
| ""        | 0             |
| "   "     | 0             |
| "hello"   | NaN           |
| "100abc"  | NaN           |
| true      | 1             |
| false     | 0             |
| null      | 0             |
| undefined | NaN           |
-----------------------------

> [!IMPORTANT]
> Notice these two cases:
-------------------------------------------
| console.log(Number(""));         // 0   |
| console.log(Number(undefined));  // NaN |
-------------------------------------------
> An empty string becomes zero, but an undefined value becomes NaN.
> This is important when accepting user input.
> An empty field should not automatically be treated as a valid zero in every application.

> [!NOTE]
> JavaScript recognizes hexadecimal numeric notation.
---------------------------------------
| console.log(Number("0x10"));  // 16 |
---------------------------------------

## Unary plus (+)
Unary plus attempts to convert its operand into a number.
---------------------------------
| const rawSteps = "10000";     |
| const steps = +rawSteps;      |
| console.log(steps);  // 10000 |
---------------------------------

It behaves similarly to Number():
----------------------
| +"100";    // 100  |
| +"10.5";   // 10.5 |
| +"";       // 0    |
| +"hello";  // NaN  |
| +true;     // 1    |
----------------------

> [!ENGINEERING]
> For readability, I generally recommend Number() when we are explicitly converting user input.

## Number.isNaN()
Let's take this:
----------------------------------
| const steps = Number("hello"); |
| console.log(steps);  // NaN    |
----------------------------------

How can we detect this?
-------------------------------------
| console.log(Number.isNaN(steps)); |
-------------------------------------
Number.isNaN() checks whether the supplied value is actually the special NaN value.

Compare:
-------------------------------------------------
| console.log(Number.isNaN(NaN));      // true  |
| console.log(Number.isNaN("hello"));  // false |
-------------------------------------------------
Why the second result false?
Because "hello" is a string, not the numeric NaN value.
To check conversion:
-----------------------------------------------
| const input = "hello";                      |
| const number = Number(input);               |
| console.log(Number.isNaN(number));  // true |
-----------------------------------------------

## Number.isFinite()
This method is especially useful for validating numeric calculations.
------------------------------------------------------
| console.log(Number.isFinite(100));        // true  |
| console.log(Number.isFinite(10.6));       // true  |
| console.log(Number.isFinite(NaN));        // false |
| console.log(Number.isFinite(Infinity));   // false |
| console.log(Number.isFinite(-Infinity));  // false |
------------------------------------------------------
It checks whether a value is a finite number.

> [!IMPORTANT]
--------------------------------------------------
| console.log(Number.isFinite("100"));  // false |
--------------------------------------------------
> Even though "100" can be converted into a number, it is still a string here.

> [!PRACTICAL]
> A practical pattern:
-------------------------------------------------
| const rawSteps = "10000";                     |
| const steps = Number(rawSteps);               |
| const isValidNumber = Number.isFinite(steps); |
| console.log(isValidNumber);  // true          |
-------------------------------------------------

> [!REMEMBER]
> Number.isNaN() checks specifically for NaN.
> Number.isFinite() rejects NaN, positive infinity, and negative infinity.
> Neither method checks whether a value is valid according to our application's business rules.

> [!EXAMPLE]
--------------------------------------------------
| const weight = -80;                            |
| console.log(Number.isFinite(weight));  // true |
--------------------------------------------------
> It's finite, but a negative body weight is not valid for our intended application.

## parseInt() and parseFloat()
JavaScript also provides:
- parseInt() → parses an integer from the beginning of a string.
- parseFloat() → parses a floating-point number from the beginning of a string.

> [!EXAMPLES]
-------------------------------------------------
| console.log(parseInt("100"));       // 100    |
| console.log(parseInt("100.75"));    // 100    |
| console.log(parseFloat("100.75"));  // 100.75 |
-------------------------------------------------

> [!IMPORTANT]
-----------------------------------------------
| console.log(Number("100abc"));    // NaN    |
| console.log(parseInt("100abc"));  // 100    |-----------------------------------------------
> Number() attempts to convert the whole string.
> parseInt() reads an integer from the beginning and stops when it reaches a character that doesn't fit the number.
> This means parseInt() is not automatically better for validating user input.
------------------------------
| parseInt("12.9kg");  // 12 |
------------------------------
> It may accept something that our application should reject.

> [!ENGINEERING]
> Choose the conversion method based on the input format we intend to accept.
> Don't use parseInt() simply because it appears more forgiving.

*/