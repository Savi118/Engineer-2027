/*
--------------------
# var, let & const |
--------------------

JavaScript provides three main ways to declare variables:
---------
| var   |
| let   |
| const |
---------

They are not interchangeable.

## var
var is the older way of declaring variables.
--------------------------
| var username = "Savi"; |
| username = "Alex";     |
| console.log(username); |
--------------------------
Output:
--------
| Alex |
--------
We can reassign a var variable.

We can also redeclare it:
---------------------
| var age = 20;     |
| var age = 25;     |
| console.log(age); |
---------------------
Output:
------
| 25 |
------

This behavior can introduce bugs in larger applications.

> [!IMPORTANT]
> var is function-scoped, not block-scoped.

## let
let was introduced in ES6 (ECMAScript 2015).
------------------------
| let weight = 80;     |
| weight = 85;         |
| console.log(weight); |
------------------------
Output:
------
| 85 |
------
We can reassign a let variable.

However, we cannot redeclare the same let binding in the same scope:
--------------------------------
| let age = 20;                |
| let age = 25; // SyntaxError |
--------------------------------

> [!IMPORTANT]
> let is block-scoped.

## const
const is used when you don't want to reassign a variable binding.
----------------------------
| const username = "Savi"; |
----------------------------

This is allowed:
----------------------------
| const username = "Savi"; |
| console.log(username);   |
----------------------------

But this is not:
-----------------------------------
| const username = "Savi";        |
| username = "Alex"; // TypeError |
-----------------------------------

We must initialize a const variable when declaring it.
This is invalid:
--------------
| const age; | 
--------------

> [!IMPORTANT]
> const is also block scoped.
> const does not make objects immutable.
> Consider:
--------------------------
| const user = {         |
|   name: "Savi";        |
|   age: 22;             |
| }                      |
| user.age = 23;         |
| console.log(user.age); |
--------------------------
> Output:
------
| 23 |
------
> This works!
> Why?
> Because const prevents reassignment of the variable binding.
> It does not prevent mutation of the object refered to by that binding.
> But this is invalid:
-------------------
| const user = {  |
|   name: "Savi"; |
| }               |
| user = {        |
|   name: "Alex"; |
| }               |
-------------------
> We are attempting to assign a different object to the same constant binding.

## Comparison
---------------------------------------------------
| Feature                     | var | let | const |
|-----------------------------|-----|-----|-------|
| Reassignment                | Yes | Yes | No    |
| Redeclaration in same scope | Yes | No  | No    |
| Block-scoped                | No  | Yes | Yes   |
| Must initialize immediately | No  | No  | Yes   |
---------------------------------------------------

** Which should we use?
Our default engineering practice:
* Use const when you don't need to reassign the binding.
* Use let when reassignment is necessary.
* Avoid var in modern JavaScript unless you're deliberately working with legacy code or studying its behavior.

## Scope
Look at this:
----------------------
| {                  |
|   let score = 100; |
| }                  | 
| console.log(score) |
----------------------
This produces an error because score was declared inside a block and isn't accessible outside it.

Now:
----------------------
| {                  |
|   var score = 100; |
| }                  | 
| console.log(score) |
----------------------
This works because var is not block-scoped.

> [!REMEMBER]
> This distinction is worth remembering:
> - SyntaxError → code violates JavaScript syntax rules.
> - TypeError → an operation is invalid for the given value or situation.
> var → function-scoped
> let → block-scoped
> const → block-scoped
*/
