/*
------------
# Question |
------------ 

> Answer these question in own words.

1. What is a function, and what problem does it solve?
- A function is a block of instruction which we solve particular task and we can reuse it whenever we need.
It solves duplication of logic. We define a function one time and can use it multiple times as we needed.

2. What is the difference between defining and invoking a function?
- Defining means initializing a function and write instruction to its body. While invoking means calling that function to execute the instruction which we gave to it.

3. What are parameters and arguments?
- Parameters are the named bindings declared in the function definition that receive the argument values during a call. While arguments are the values or data provided during invoking a function to fulfill the parameters requirement which can execute tasks.

4. What is a return value?
- A return value is value which provided by function after its execution. A return statement exits the function with a value.

5. Why does a function without an explicit return produce undefined?
- A function returns undefined if execution reaches its end without an explicit return value. A bare return; also returns undefined.

6. Explain the difference between return and console.log().
- return is a keyword used to return a value when a function executes their task while console.log() is a inbuilt function of JavaScript which prints the value inside console.

7. What is function scope?
- When a variable which is defined inside a function and can be excessed only within the function known as function scope. var is a function-scoped.

8. What is block scope?
- A variable which is defined inside a curly braces {} and can be excessed only within those braces. let and const are block-scoped.

9. What is the scope chain?
- It's when a function finding a variable to its lexical scope and check outer scope to outermost scope for its definition.

10. What is variable shadowing?
- Variable shadowing occurs when a variable is declared in an inner scope using the same identifier as a variable in an outer scope. The inner declaration takes precedence within its scope, without modifying the outer variable.

11. How does a function declaration differ from a function expression?
- Function declarations are generally initialized during scope setup, allowing calls before their textual declaration within the same scope. Their accessibility is still limited by their scope.
A function expression is a way to define a anonymous function and assigned to a variable so it can be accessed and used anywhere it is called.
A function expression isn't necessarily anonymous.

12. What is an arrow function?
- Arrow functions are shorter syntax for function expression and it can be assigned to a variable and get invoke whenever we needed. It is mostly used for straightforward calculations and callbacks because it can be shorter in syntax than other two ways.

13. What is implicit return?
- When an arrow function body contains a single expression, so we can omit the braces and return:
--------------------------------
| const sum = (a, b) => a + b; |
--------------------------------
This is known as an implicit return.

14. What is a pure function?
- A function which produces the same result for same inputs and does not modify any external state or cause obervable side effects. A function can modify a variable inside its scope and still be pure.

15. Why should a program be decomposed into smaller functions?
- It makes a program easier to understand, debug, read, improve, and maintain. 

*/
