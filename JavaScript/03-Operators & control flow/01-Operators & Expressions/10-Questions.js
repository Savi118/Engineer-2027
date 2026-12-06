/*
------------
# Question |
------------ 

> Answer these question in own words.

1. What is an operator? What is an operand?
- Operator: A symbol or keyword that specifies an operation.
Operand: The value or expression on which an operator operates.

2. What is the difference between = and ===?
- = is an assignment operator which bind value or expression to a variable. It can also be used with other assignment targets, such as object properties.
=== is strict equality comparison operator which checks between two operands have same value and same type.
If either one of them is wrong === return false. 

3. Why does 10 + "5" produce a different kind of result than 10 - "5"?
- 10 + "5" produce 105 because of string concatenation + changes number into string by type coercion.
while 10 - "5" produces 5 because subtraction, multiplication, and division perform numeric conversion when needed. But JavaScript has other operators with their own conversion rules.
An invalid numeric conversion produces NaN:
-------------------------------------
| console.log(10 - "hello"); // NaN |
-------------------------------------

4. What does the remainder operator do? Give one practical use.
- Remainder operator give the remainder of any division process. 
Practical use of remainder operator is checking for a number is odd or even.
----------------------------------
| let num = 33;                  |
| const isEven = num % 2 === 0;  |
| console.log(isEven);  // false |
----------------------------------

5. Explain the difference between x++ and ++x.
- Postfix assign value first then increment.
-----------------------------
| let x = 5;                |
| let result = x++;         |
| console.log(x);      // 6 |
| console.log(result); // 5 |
-----------------------------
It because result store the current value of x which is 5 after then it increment by 1 and x becomes 6.

Prefix increment first then assign it to variable
-----------------------------
| let x = 5;                |
| let result = ++x;         |
| console.log(x);      // 6 |
| console.log(result); // 6 |
-----------------------------
It because result increment the value of x then current value becomes 6 and then it store it.

When used as standalone statements, both increment the variable by one, so their resulting variable state is identical.

6. Why does false && someExpression potentially skip evaluating someExpression?
- JavaScript knows that an AND expression cannot produce a truthy result if its left operand is falsy. Therefore, it doesn't need to evaluate the right operand.

7. Why does true || someExpression potentially skip evaluating someExpression?
- JavaScript knows that when an OR expression's left operand is truthy, the OR expression is already satisfied.

8. Do && and || always return Boolean values?
- These operators return operand values, not necessarily Boolean values.
Their evaluation uses truthiness, but their results can be numbers, strings, objects, or other values.

9. Why is an empty array truthy in JavaScript?
- Arrays are objects in JavaScript, and objects are truthy, even when empty.

10. What is the difference between truthiness and validation?
- Truthiness: Determines how JavaScript treats a value in a Boolean context.
Validation: Determines whether a value satisfies the application's requirements.

11. What is operator precedence? How can parentheses help?
- When an expression contains multiple operation, JavaScript must determine which operations needs to be done first in which operator precedence helps. It's a set of rules for evaluating the expression.
Parantheses establish grouping, which determines the order in which their contents are evaluated.

12. Explain the difference between an expression and a statement using your own example.
- An expression is a piece of code which evaluates and produce a value.
-------------
| 10 + 5    |
| 50 / 4    |
| age >= 18 |
-------------
These are expression which produces a value.

A statement is an instruction which performs an action.
-------------------------------------
| // Variable declaration statement |
| let age = 19;                     |
| // assignment statement           |
| age = 22;                         |
| const isEligible = age >= 18;     |
| // Expression statement           |
| console.log(isEligible);          |
-------------------------------------
These are all examples of statement.


*/
