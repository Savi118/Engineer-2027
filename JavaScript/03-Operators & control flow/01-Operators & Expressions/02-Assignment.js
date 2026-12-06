/*
------------------------
# Assignment Operators |
------------------------


## What is assignment?
Assignment means placing a value into a variable binding.
-----------------
| let age = 20; |
-----------------
The = symbol is an assignment operator, not a mathematical equality symbol.

It assigns the value on its right to the variable on its left.
-----------------
| let age = 20; |
| age = 25;     |
-----------------
After the second statement, the binding age holds the value 25.

## Compound assignment operators
Instead of writing:
--------------------------------
| let steps = 5000;            |
| steps = steps + 1000;        |
| console.log(steps);  // 6000 | 
--------------------------------
We can write:
--------------------------------
| let steps = 5000;            |
| steps += 1000;               |
| console.log(steps);  // 6000 |
--------------------------------
+= combines addition and assignment.

| Operator | Equavalent Operation |
|----------|----------------------|
| +=       | x = x + value        |      
| -=       | x = x - value        |
| *=       | x = x * value        |
| /=       | x = x / value        |
| %=       | x = x % value        |
| **=      | x = x ** value       |
-----------------------------------

> [!EXAMPLE]
--------------------------------
| let balance = 1000;          |
|                              |
| balance += 500;              |
| balance -= 200;              |
| balance *= 2;                |
| balance /= 4;                |
|                              |
| console.log(balance); // 650 |
--------------------------------
> Let's trace it:
-----------------------
| Operation | Balance |
|-----------|---------|
| Initial   | 1000    |
| += 500    | 1500    |
| -= 200    | 1300    |
| *= 2      | 2600    |
| /= 4      | 650     |
-----------------------
> This pattern is extremely common in programs where values change over time.

> [!IMPORTANT]
> Assignment operators require a variable that can be reassigned.
-------------------------------
| const steps = 10000;        |
| steps += 500;  // TypeError |
-------------------------------
> The binding cannot be reassigned because it was declared with const.

## Increment and decrement
JavaScript provides special operators for increasing and decreasing a numeric variable by one.
-----------------------------
| let count = 5;            |
| count++;                  |
| console.log(count);  // 6 |
-----------------------------
And:
-----------------------------
| let count = 5;            |
| count--;                  |
| console.log(count);  // 4 |
-----------------------------
These are called:
* ++ → increment 
* -- → decrement
They are commonly used in loops and counters.

### Prefix vs postfix
This is a subtle important distinction.
------------------------------
| let x = 5;                 |
| const result = x++;        |
| console.log(x);       // 6 |
| console.log(result);  // 5 |
------------------------------
** Postfix x++ :
* Produces the old value.
* Increment the variable.

Now compare:
------------------------------
| let x = 5;                 |
| const result = ++x;        |
| console.log(x);       // 6 |
| console.log(result);  // 6 |
------------------------------

** Prefix ++x :
* Increments the variable.
* Produces the new value.

> [!REMEMBER]
> x++ → use the old value, then increment.
> ++x → increment first, then use the new value.
> When used alone as a statement, both increment the variable by one.

*/
