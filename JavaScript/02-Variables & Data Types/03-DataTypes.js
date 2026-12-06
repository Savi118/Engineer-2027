/*
--------------
# Data Types |
-------------- 

## What is Data Type?
A data type describes the kind of value JavaScript is working with and influences the operations that make sense for it.

> [!IMPORTANT]
> We can check data types of value with 'typeof':
--------------------------------
| console.log(typeof 100);     |
| console.log(typeof "Hello"); |
| console.log(typeof true);    |
--------------------------------
> Output:
-----------
| number  |
| string  |
| boolean |
-----------

> typeof null returns "object" because of a historical JavaScript behavior.
> But null is a primitive value, not an object.
> Also, typeof reports arrays as "object". To identify an array, JavaScript provides:
----------------------
| Array.isArray([]); |
----------------------

## JavaScript data type categories
JavaScript has two broad categories:
1. Primitive (Single, immutable values):
Primitive values are immutable values that represent individual pieces of data.
- Number
- String
- BigInt
- Boolean
- Undefined
- Null
- Symbol

2. Non-primitive (Objects and reference based values):
- Objects
- Arrays
- Functions
- Dates
- Maps
- Sets
*/

console.log(typeof 100);
console.log(typeof "Hello");
console.log(typeof true);
