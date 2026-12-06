/*
-------------------------------------
# Variables and Memory Fundamentals |
-------------------------------------

## What is a variable?
A variable is a named binding that allow us to access a value in our program.
---------------
| let x = 80; |
---------------
Break it down:
---------------------------------
| Part   | Meaning              |
|--------|----------------------|
| let    | Declares a variable  |
| weight | Variable name        |
| =      | Assignment operator  |
| 80     | Value being assigned |
---------------------------------
Now we can use the variable:
------------------------
| console.log(weight); |
------------------------
Output:
------
| 80 |
------

> [!IMPORTANT]
> Why do variables exist?
> Imagine calculating calories for 100 different food items.
> Without variables, repeatedly writing raw values would make the program difficult to understand and maintain.
> Variables provide meaningful names to data.

## Declaration, initialization and reassignment
These three terms are important.

### Declaration'
Creating a variable:
----------
| let x; |
----------

### Initialization
Giving a variable its initial value:
---------------
| let x = 90; |
---------------

### Reassignment
Giving an existing variable another value:
-------------------------
| let x = 20;           |
| x = 30; // reassigned |
-------------------------
Notice that we don't write let again during reassignment.
-------------------
| let x = 20;     |
| x = 30;         |
| x = 25;         |
| console.log(x); |
-------------------
Output:
------
| 25 |
------
The variable x's current value is 25.

## Variables and memory - a useful mental model
Imagine a simplified memory model:
--------------------------------------
| Variable bindings                  |
|  --------------------------------- |
|  | Variable      | Variable      | |
|  |---------------|---------------| |
|  | weight        | steps         | |
|  |---------------|---------------| |
|  | 80            | 10000         | |
|  | Current value | Current value | |
|  --------------------------------- | 
| Conceptual illustration,           |
| not a literal diagram of           |
| JavaScript engine memory.          |
--------------------------------------
We can think of a variable as a named way to access a value.

> [!IMPORTANT]
> A variable is not the same thing as the value it refers to.
---------------
| let a = 10; |
| let b = a;  |
---------------
> There are two variables bindings, and both initially hold the numerical value 10.
> When we do:
-----------
| b = 20; |
-----------
> We can change the value associated with b, not a.
> For objects , assignment behaves differently because references are copied.

*/