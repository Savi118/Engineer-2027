/*
----------------------------------------
# Truthy, Falsy and Boolean Conversion |
----------------------------------------

JavaScript has a feature where non-Boolean values can behave like true or false in logical contexts.
This is called truthiness.

## Truthy values 
A value is truthy when JavaScript treats it as true in a Boolean context.
-----------------------------------
| Boolean(1);             // true |
| Boolean(-1);            // true |
| Boolean("hello");       // true |
| Boolean("0");           // true |
| Boolean([]);            // true |
| Boolean({});            // true |
| Boolean(function(){});  // true |
-----------------------------------

Notice something interesting:
---------------------------
| Boolean("0");  // true  |
| Boolean(0);    // false |
---------------------------
The string "0" is truthy because it's a non-empty string.

> [!IMPORTANT]
> A string containing spaces is non-empty, so it is truthy.
---------------------------------------
| console.log(Boolean(" "));  // true |
---------------------------------------


## Falsy values
There are a limited number of falsy values in JavaScript.
----------------------------------
| Value     | Boolean Conversion |
|-----------|--------------------|
| false     | false              |
| 0         | false              |
| -0        | false              |
| 0n        | false              |
| ""        | false              |
| null      | false              |
| undefined | false              |
| NaN       | false              |
----------------------------------

> [!EXAMPLE]
----------------------------------------------
| console.log(Boolean(0));          // false |
| console.log(Boolean(""));         // false |
| console.log(Boolean(null));       // false |
| console.log(Boolean(undefined));  // false |
| console.log(Boolean(NaN));        // false |
----------------------------------------------

> [!IMPORTANT]
> Most other values are truthy, including empty arrays and empty objects.
--------------------------------------
| console.log(Boolean([]));  // true |
| console.log(Boolean({}));  // true |
--------------------------------------
> An empty array is not falsy just because it contains no elements.

## Why truthiness is useful?
Imagine we want to determine whether the user entered a name.
------------------------------------------
| const username = "";                   |
| const hasUsername = Boolean(username); |
| console.log(hasUsername);  // false    |
------------------------------------------
Or, using the logical NOT operator:
----------------------------
| const username = "";     |
| if (!username) {         |
|   // Username is missing |
| }                        |
----------------------------

## Truthiness and real-world validation
Truthiness alone does not mean a value is valid
------------------------------------------
| const weight = -80;                    |
| console.log(Boolean(weight));  // true |
------------------------------------------
A negative weight is truthy, but it isn't valid for our intended application.

Likewise:
---------------------------------------
| const age = "abc";                  |
| console.log(Boolean(age));  // true |
---------------------------------------
It is truthy, but it isn't a valid numeric age.

> [!ENGINEERING DISTINCTION]
> Truthiness answers whether a value behaves as true in a Boolean context.
> Validation determines whether a value satisfies your application's requirements.

> [!EXAMPLE]
> Proper weight validation might involve:
> - Is the input numeric?
> - Is it finite?
> - Is it greater than zero?
> - Is it within a reasonable range for this application's purpose?
*/
