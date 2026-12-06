/*
---------------------
# Equality Coercion |
---------------------

## Strict equality
Strict equality does not perform the ordinary type coercion of loose equality.
---------------------------------------
| console.log(10 === "10");  // false |
| console.log(true === 1);   // false |
---------------------------------------

## Loose equality
JavaScripts attempts to convert values according to its equality comparison rules.
-------------------------------------
| console.log(10 == "10");  // true |
| console.log(true == 1);   // true |
| console.log(false == 0);  // true |
-------------------------------------
This is not simply "converts everything to a number". The rules vary depending on the operand types.

Consider:
---------------------------------------------
| console.log(null == undefined);  // true  |
| console.log(null == 0);          // false |
---------------------------------------------
These are important special cases.

## Why loose equality can become confusing
Consider:
-------------------------------------
| console.log("" == 0);     // true | 
| console.log(" " == 0);    // true |
| console.log("0" == 0);    // true |
| console.log(false == 0);  // true |
-------------------------------------
Different types can compare equal after coercion.
This can make application logic difficult to reason about.

Therefore, prefer:
-------
| === |
| !== |
-------
unless we have a deliberate reason to use loose equality.


*/