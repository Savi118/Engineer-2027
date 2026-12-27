/*
-------------------------
# Defensive Programming |
-------------------------

## What is defensive programming?
Defensive programming means designing software with the assumption that inputs, dependencies, and operating conditions may not always behave as expected.

It involves anticipating failure conditions and preventing them from producing unpredictable behavior.

Consider :
---------------------------------------------
| function calculateAverage(total, count) { |
|   return total / count;                   |
| }                                         |
---------------------------------------------
This function assumes:
- total is a valid number.
- count is a valid number.
- count is greater than zero.

But none of these assumption are enforced.

Let's test a few inputs:
----------------------------------------------
| calculateAverage(100, 5);      // 20       |
| calculateAverage(100, 0);      // Infinity |
| calculateAverage("hello", 5);  // NaN      |
| calculateAverage(100, -5);     // -20      |
----------------------------------------------
Only the first result is obviously valid for a typical average calculation.
The function needs an explicit contract.

## Input contracts
A function contract defines what a function expects and what it promises.

> [!EXAMPLE]
-----------------------------------------------
| Function: calculateAverage                  |
|                                             |
| Inputs:                                     |
| - total: finite number                      |
| - count: positive safe number               |
|                                             |
| Ouput:                                      |
| - finite average as a number                |
|                                             |
| Failure:                                    |
| - invalid input must be reported explicitly |
-----------------------------------------------
> This is called establishing preconditions and postconditions.
> - Precondition: What must be true before the function runs.
> - Postcondition: What must be true when the function completes successfully.

These concepts are important in production engineering.

## Validation before processing
Consider:
-----------------------------------------------------------------------
| function calculateAverage(total, count) {                           |
|   if (!Number.isFinite(total)) {                                    |
|     throw new TypeError("Total must be a finite number.");          |
|   }                                                                 |
|                                                                     |
|   if (!Number.isSafeInteger(count) || count <= 0) {                 |
|     throw new RangeError("Count must be a positive safe integer."); |
|   }                                                                 |
|                                                                     |
|   return total / count;                                             |
| }                                                                   |
-----------------------------------------------------------------------
Why these checks?
- Number.isFinite() rejects strings, NaN and infinities.
- Number.isSafeInteger() ensures count is a safe integer.
- count <= 0 prevents zero and negative divisors.

Notice that checks happen before calculation.

Also, the error classes communicate different problems:
- TypeError: wrong kind of input.
- RangeError: a value outside the allowed range.

## Validate at the data boundary 
Imagine this flow:
------------------------------------------------------
|         --------------------------------           |
|         |       External input         |           |
|         | CLI / API / databases / user |           |
|         --------------------------------           |
|                        ↓                           |
|   -------------------------------------------      |
|   |            Validation boundary          |      |            
|   | Check types, ranges and required fields |      |
|   -------------------------------------------      |
|                        ↓                           |
| ----------------------- -------------------------- |
| |        Valid        | |         Invalid        | |           
| | Continue processing | | Reject or report error | |
| ----------------------- -------------------------- |
------------------------------------------------------

Examples of data boundaries:
- CLI: user input enters your application.
- API: request body enters your backend.
- Database: records are read from persistent storage.
- Third-party API: external response enters your application.

> [!IMPORTANT]
> Don't assume external data is valid just because it came from a database or another service.

## Validation is not the same as exception handling
This distinction is especially important.

Validation asks:
"Is the input acceptable?"

Exception handling asks:
"What should happen if an operation fails unexpectedly or cannot proceed?"

> [!EXAMPLE]
-------------------------------------------------------
| function validateAge(age) {                         |
|   if (!Number.isSafeInteger(age) || age < 0) {      |
|     return {                                        |
|       success: false,                               |
|       error: "Age must be an non-negative integer." |  
|     };                                              |
|   }                                                 |
|                                                     |
|   return {                                          |
|     success: true;                                  |
|     data: age                                       |
|   };                                                |
| }                                                   |
-------------------------------------------------------
> This function reports an unexpected validation failure through a returned object.
> It doesn't need to throw an exception.
> The caller decides what to do next.

*/

// Exercise
// A contract is designed for this function as per your answer:
{
  function calculateDiscount(price, discountPercentage) {
    return price - (price * discountPercentage) / 100;
  }
}
/*
Assume this function is used in an e-commerce application.

Think about:
1. What should be the valid type of price?
- Number

2. Can price be negative?
- No

3. What should the valid range of discountPercentage be?
- 0-100%

4. Should discountPercentage accept decimal values, such as 12.5?
- Yes

5. What should happen if either input is NaN or Infinity?
- It should be reported.

6. Should invalid input return a structured result or throw an exception? Explain your design decision.
- Structured result it can be useful for the caller to handle data easily.
*/

{
  /*
Now implement calculateDiscount() independently.

Requirements:
1. Validate both input types and numerical values.
2. Reject negative prices.
3. Reject discounts outside 0–100.
4. Accept decimal percentages.
5. Return the structured result.
6. Don't use console.log() inside the calculation function.
7. Test at least five valid and invalid cases.

** Test cases
----------------------------------------
| Input	          | Expected result    |
|-----------------|--------------------|
| (100, 10)       | Final price: 90    |
| (100, 0)        | Final price: 100   |
| (100, 100)      | Final price: 0     |
| (0, 50)         | Final price: 0     |
| (-100, 10)      | Invalid price      |
| (100, 120)      | Invalid discount   |
| "(""100"", 10)" | Invalid price type |
| (100, Infinity) | Invalid discount   |
----------------------------------------

** Successful calculation:
-------------------------------
| {                           |
|   success: true,            |
|   data: {                   |
|     originalPrice: 100,     |
|     discountPercentage: 10, |
|     discountAmount: 10,     |
|     finalPrice: 90          |
|   },                        |
|   error: null               |
| }                           |
-------------------------------

** Failed calculation:
-----------------------------------------------------------
| {                                                       |
|   success: false,                                       |
|   data: null,                                           |
|   error: "Price must be a finite, non-negative number." |
| }                                                       |
-----------------------------------------------------------

*/

  // My implementation.

  function calculateDiscount(price, discountPercentage) {
    if (!Number.isFinite(price) || price < 0) {
      return {
        success: false,
        data: null,
        error: "Price must be a finite, non-negative number.",
      };
    }
    if (
      !Number.isFinite(discountPercentage) ||
      discountPercentage > 100 ||
      discountPercentage < 0
    ) {
      return {
        success: false,
        data: null,
        error: "Discount percentage must be a finite and in between 0-100.",
      };
    }

    const discountAmount = price * (discountPercentage / 100);
    const finalPrice = price - discountAmount;

    return {
      success: true,
      data: {
        originalPrice: price,
        discountPercentage,
        discountAmount,
        finalPrice,
      },
      error: null,
    };
  }

  console.log(calculateDiscount(100, 10));
  console.log(calculateDiscount(100, 0));
  console.log(calculateDiscount(100, 100));
  console.log(calculateDiscount(0, 50));
  console.log(calculateDiscount(-100, 10));
  console.log(calculateDiscount(100, 120));
  console.log(calculateDiscount("100", 10));
  console.log(calculateDiscount(100, Infinity));
  console.log(calculateDiscount(0.1, 10) );
}
