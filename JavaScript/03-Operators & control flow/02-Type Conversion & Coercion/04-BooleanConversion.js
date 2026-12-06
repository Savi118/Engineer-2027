/*
----------------------
# Boolean Conversion |
----------------------

## Boolean()
It converts values according to JavaScript's truthiness rules.
--------------------------------------------
| console.log(Boolean(1));        // true  |
| console.log(Boolean(0));        // false |
| console.log(Boolean("Hello"));  // true  |
| console.log(Boolean(""));       // false |
--------------------------------------------

The complete falsy list:
-------------
| false     |
| 0, -0     |
| 0n        |
| ""        |
| null      |
| undefined |
| NaN       |
-------------
Most other values are truthy.

> [!EXAMPLE]
--------------------------------------
| console.log(Boolean([]));  // true |
| console.log(Boolean({}));  // true |
--------------------------------------

## Double NOT (!!)
We may see the pattern in JavaScript code:
-----------------------------------
| const value = "hello";          |
| console.log(!value);   // false |
| console.log(!!value);  // true  |
-----------------------------------
Why?
The first ! converts the value to a Boolean and reverses its truthiness.
The second ! reverses it again.
So:
-----------
| !!value |
-----------
produces a Boolean representing the original value's truthiness.
Its equivalent to:
-------------------
| Boolean(value); |
-------------------

> [!ENGINEERING]
> For readability, Boolean() is often preferable when we're learning or explaining code.

*/

