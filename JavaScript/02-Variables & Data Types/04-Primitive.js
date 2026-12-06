/*
------------------------
# Primitive Data Types |
------------------------


## What is the use of primitive data types?
Primitive values are the basic building block of JavaScript.

JavaScript has seven primitive types.

### String
A string represents textual data.
-----------------------------------------------
| let username = "Savi";                      |
| let city = "Noida";                         |
| let message = 'Welcome to Engineering 2027' |
-----------------------------------------------

String can be written using:
- Single quotes: 'Hello'
- Double quotes: "Hello"
- Backticks: `Hello`

> [!IMPORTANT]
> Backticks are particularly useful because they support template literals.
------------------------------------------
| let username = "Savi";                 |
| let message = `Welcome , ${username}`; |
| console.log(message);                  |
------------------------------------------
> Output:
-----------------
| Welcome, Savi |
-----------------
> The ${} syntax allows us to insert expressions inside template literals.

Strings are immutable.

> [!NOTE]
> Immutable means that an existing string value cannot be changed.
----------------------
| let name = "Savi"; |
| name[0] = "R";     |
| console.log(name); |
----------------------
> Output:
--------
| Savi |
--------
> We cannot directly modify an individual character in an existing string.
> We can, however, create a new string:
------------------
| name = "Ravi"; |
------------------
> Here , the variable is reassigned to a different string value.
> The original string was not modified.

### Number
JavaScript uses the number type for ordinary integers and decimal numbers.
--------------------------
| let age = 22;          |
| let weight = 90;       |
| let temperature = -5;  |
| let percentage = 99.9; |
--------------------------

> [!IMPORTANT]
> JavaScript doesn't have separate ordinary int and float types.
> Both are represented using the number type.
-----------------------------
| console.log(typeof 100);  |
| console.log(typeof 10.5); |
-----------------------------

** Special Numeric Values :
JavaScript also has some unusual numeric values:
------------------------------------------
| console.log(10 / 0);      // Infinity  |
| console.log(-10 / 0);     // -Infinity |
| console.log("hello" * 2); // NaN       |
------------------------------------------

Three things to understand:
* Infinity : represents positive infinity.
* -Infinity : represents negative infinity.
* NaN : represents an invalid numerical result.

> [!REMEMBER]
> typeof NaN returns "number".

** A numerical limitation :
JavaScript's ordinary number type uses IEEE 754 double-precision floating points(binary64) representation.
This means some decimal calculations aren't perfectly precise:
---------------------------
| console.log(0.1 + 0.2); |
---------------------------
Output:
-----------------------
| 0.30000000000000004 |
-----------------------
Why?
Because some decimal fractions cannot be represented exactly in binary floating-point.
This becomes important in financial calculations and precision-sensitive applications.

### Boolean
Boolean values represent logical truth.

There are only two Boolean values:
---------
| true  |
| false |
---------

> [!EXAMPLE]
--------------------------- 
| let isLoggedIn = true;  |
| let hasPremium = false; |
---------------------------

Booleans are heavily used in conditional logic.
----------------------------
| let age = 22;            |
| let isAdult = age >= 18; |
| console.log(isAdult);    |
----------------------------
Output:
--------
| true |
--------

The comparison expressions produces a Boolean value.

> [!EXAMPLE]
> Comparisons Operators:
--------------------------------------
| Operators  | Meaning               |
|------------|------------------------
| >          | Greater than          |
| <          | Less than             |
| >=         | Greater than or equal |
| <=         | Less than or equal    |
| ===        | Strict equality       |
| !==        | Strict inequality     |
--------------------------------------

### Undefined
undefined represents a value that has not been assigned or provided.
> [!EXAMPLE]
--------------------------
| let username;          |
| console.log(username); |
--------------------------
> Output:
-------------
| undefined |
-------------
> Why?
> Because we declared the variable but didn't assign a value to it.
> Another example:
--------------------------
| let user = {           |
|   name: "Savi"         |
| };                     |
| console.log(user.age); |
--------------------------
> Ouput:
-------------
| undefined |
-------------
> The age property doesn't exist on the object.

> [!IMPORTANT]
> Undefined often means a value is missing or hasn't been provided.

### Null
null represents an intentional absence of a a value.
---------------------------- 
| let selectedFood = null; | 
----------------------------
This can mean:
"The user has not selected a food yet."

** Compare:
--------------------------------
| let selectedFood;            |
| let selectedExercise = null; |
--------------------------------
* selectedFood is undefined because no value is assigned.
* selectedExercise is null because we intentionally assigned a empty value.

The distinction is useful when designing application data.

** Undefined vs Null
----------------------------------------------------------------------
| Undefined                         | Null                           |
|-----------------------------------|--------------------------------|
| Often means missing or unassigned | Explicit absence               |
|-----------------------------------|--------------------------------|
| Can occur automatically           | Usually assigned intentionally |
|-----------------------------------|--------------------------------|
| let x;                            | let x = null;                  |
----------------------------------------------------------------------

> [!NOTE]
> One JavaScript historical oddity:
-----------------------------
| console.log(typeof null); |
-----------------------------
> Output:
----------
| object |
----------
> This is a longstanding language quirk. null is a primitive value dispite what typeof reports.
> Do not try to use this result as proof that null is an object.

### BigInt
JavaScript's normal number type cannot safely represent every possible integer.
BigInt allows us to represent very large integers.
------------------------------------------------------
| let largeNumber = 123456789012345678901234567890n; |
| console.log(typeof largeNumber);                   |
------------------------------------------------------
Output:
----------
| bigint |
----------
Notice the n at the end.

We can also create one using:
-----------------------------------------------
| let value = BigInt("12345678901234567890"); |
-----------------------------------------------

> [!REMEMBER]
> number is used for ordinary numerical calculations.
> bigint is usen when integers exceed the safe range of number.
> We generally cannot directly mix BigInt and Number in arithmetic:
---------------------------
| 10n + 10;  // TypeError |
---------------------------
> JavaScript's safe integer range is:
---------------------------
| -(2^{53}-1)to(2^{53}-1) |
---------------------------
> We can check it by:
----------------------------
| Number.MAX_SAFE_INTEGER; |
| // 9007199254740991      |
----------------------------
> BigInt is specifically for integers, not arbitrary decimal calculations.


### Symbol
Symbol creates unique primitive values.
-----------------------------
| let id1 = Symbol("id");   |
| let id2 = Symbol("id");   |
| 
| console.log(id1 === id2); |
-----------------------------
Output:
---------
| false |
---------

Even though both Symbols have the same description, they are unique.
Symbols are useful for specialized object properties and avoiding property-name collisions.

> [!NOTE]
> We didn't need to use them frequently as a beginner, but we should know they exist.

## Primitive type summary
-------------------------------------------------------
| Type      | Example      | Purpose                  |
|-----------|--------------|--------------------------|
| String    | "Hello"      | Text                     |
|-----------|--------------|--------------------------|
| Number    | 100,10.5     | Ordinary numbers         |
|-----------|--------------|--------------------------|
| Boolean   | true, false  | Logical values           |
|-----------|--------------|--------------------------|
| Undefined | undefined    | Missing/unassigned value |
|-----------|--------------|--------------------------|
| Null      | null         | Intentional absence      |
|-----------|--------------|--------------------------|
| BigInt    | 100n         | Large integers           |
|-----------|--------------|--------------------------|
| Symbol    | Symbol("id") | Unique identifiers       |
-------------------------------------------------------

## Primitive immutability
Primitive values are immutable.

That does not mean variables holding primitive values cannot change.
-------------------
| let score = 10; |
| score = 20;     |
-------------------
This is allowed because the variable is reassigned. The primitive value 10 itself wasn't mutated.

*/
