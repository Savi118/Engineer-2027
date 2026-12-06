/*
------------------------
# Comparison Operators |
------------------------ 

## What is comparison operator?
Comparison operators compare two operands and produce a Boolean result: true or false.
This is important because program needs to make decisions.

> [!EXAMPLE]
> Is the user old enough?
> Is the account balance sufficient?
> Did the user reach their step goal?
> Is the password correct?

## Basic comparison operators
---------------------------------------------------
| Operator | Meaning                  | Example   |
|----------|--------------------------|-----------|
| >        | Greater than             | 10 > 5    |
| <        | Less than                | 5 < 10    |
| >=       | Greater than or equal to | 10 >= 10  |
| <=       | Less than or equal to    | 5 <= 5    |
| ==       | Equality                 | 5 == 5    |
| ===      | Strict equality          | 10 === 10 |
| !==      | Strict inequality        | 10 !== 5  |
---------------------------------------------------

> [!EXAMPLE]
> These expressions produce Boolean values
-----------------------------------
| console.log(10 > 5);   // true  |
| console.log(10 < 5);   // false |
| console.log(10 >= 5);  // true  |
| console.log(8 <= 7);   // false |
-----------------------------------
> The result can be stored in a variable just like any other value.
----------------------------------
| const isAdult = 22 >= 18;      |
| console.log(isAdult);  // true |
----------------------------------

## Strict Equality (===)
Strict equality compares two values without performing the usual type coercion associated with loose equality.
---------------------------------------
| console.log(10 === 10);    // true  |
| console.log(10 === "10");  // false |
| console.log(true === 1);   // false |
---------------------------------------

> [!IMPORTANT]
> For ordinary primitive comparisons, both the type and value must match.
> Objects have additional identity-based comparison behavior.
> This is why we generally prefer === in application code.

## Loose Equality (==)
Loose equality may convert values before comparing them.
-------------------------------------
| console.log(10 == "10");  // true |
| console.log(0 == false);  // true |
| console.log("" == 0);     // true |
-------------------------------------

> [!IMPORTANT]
> JavaScript's coercion rules can produce surprising results.
> Loose equality has a complex set of rules.

> [!ENGINEERING RULE]
> Prefer === and !== unless you have a specific, understood reason to use loose equality.

## Comparing strings
String can also be compared.
-----------------------------------------------
| console.log("apple" === "apple");  // true  |
| console.log("apple" === "Apple");  // false |
-----------------------------------------------
String equality is case-sensitive.

** Lexicographical comparisons are also possible:
--------------------------------------------
| console.log("apple" < "banana"); // true |
--------------------------------------------

> [!NOTES]
> String ordering is based on string comparison rules, not human intuition or dictionary rules in every language/ culture.
> Don't use string comparisons to compare dates written in arbitrary formats, or to sort human names without considering appropriate locale-aware tools.

## Comparison results can be combined
This is the beginning of decision-making logic.
-----------------------------------------
| const age = 22;                       |
| const minimumAge = 18;                |
| const isEligible = age >= minimumAge; |
| console.log(isEligible);              |
-----------------------------------------

*/

// Practice-Comparison
// Predict:

console.log(5 > 5);               // false
console.log(5 >= 5);              // true
console.log(10 !== "10");         // true
console.log(10 == "10");          // true
console.log(null === undefined);  // false
console.log(null == undefined);   // true
console.log("20" > "3");          // false
console.log(20 > "3");            // true
