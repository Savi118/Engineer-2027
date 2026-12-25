/*
------------------------------
# Types of JavaScript Errors |
------------------------------

There are three broad categories we should understand.

## Syntax errors
These occur when JavaScript code violates the language's grammatical rules.
-----------------
| const age = ; |
-----------------
JavaScript cannot parse this statement correctly.

## Runtime errors
These occur while the program is executing.
---------------------------
| const user = null;      |
| console.log(user.name); |
---------------------------
The code is syntactically valid, but accessing a property of null throws a TypeError.

## Logical errors
These occur when the program executes but produces an incorrect result because its logic is wrong.
-------------------------------------------
| function calculateArea(length, width) { |
|   return length + width;                |
| }                                       |
|                                         |
| console.log(calculateArea(5, 4));  // 9 |
-------------------------------------------
The intended calculation is multiplication, but the programmer used addition.
No exception is thrown.

** Comparison
---------------------------------------------------------
| Type          | When detected   | Typical behavior    |
|---------------|-----------------|---------------------|
| Syntax error  | Parsing         | Code cannot execute |
|               |                 | normally            |
|---------------|-----------------|---------------------|
| Runtime error | Execution       | An exception may be | 
|               |                 | thrown              |
|---------------|-----------------|---------------------|
| Logical error | Usually through | Incorrect result    |
|               | testing or      |                     |
|               | Observation     |                     |
---------------------------------------------------------

## Detection
An important distinction is that not all errors are detected in the same way.
---------------------------------------------------------------
| Error	  | How we commonly detect it                         |
|---------|---------------------------------------------------|
| Syntax  | Parser, editor, linter                            |
|---------|---------------------------------------------------|
| Runtime | Execution, logs, monitoring                       |
|---------|---------------------------------------------------|
| Logical | Tests, assertions, code review, observed behavior |
---------------------------------------------------------------
For example, a logical error may remain undetected in production if the tests don't cover the relevant case.

*/

// Exercise
// Classify each example as a syntax, runtime , or logical error.
// For each, identify the error type and explain why. Also tell whether JavaScript itself necessarily throws an exception.

// A
{
  // const result = 10 + ;
}

/*
Answer here :
SyntaxError
JavaScript itself throws error because after + operator there is no value written.
*/

// B
{
  const items = null;
  console.log(items.length);
}

/*
Answer here :
RuntimeError
JavaScript itself throws a type error when code is executing because null has no properties.
*/

// C
{
  function calculateDiscount(price, discount) {
    return price + discount;
  }
}
// Assume the intended behavior is to subtract the discount.

/*
Answer here :
LogicalError
This error comes visible by testing the logic because the logic should be subtraction and we are adding the discount and price.
*/

// D
{
  const numbers = [10, 20, 30];
  console.log(numbers[10].toFixed(2));
}

/*
Answer here :
RuntimeError
JavaScript throws an type error because numbers[10] is not defined the length of number is 3 so 10th index is not defined.
*/

// E
{
  function isAdult(age) {
    return age > 18;
  }
}
// Assume the intended rule is that a person becomes an adult at 18.

/*
Answer here :
LogicalError
According to logic it returns true if user age is age 18 he should be an adult there should be greater than or equal to sign needed.
*/
