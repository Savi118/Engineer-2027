/*
-------------------------------------
# Variables & Data Types Assessment |
-------------------------------------
*/

// ## Section A : Predict the Output
// Question 1 : Write the exact output?
let x = 10;
let y = x;

y = 20;
console.log(x);
console.log(y);

/*
> Answer here :-
10
20
*/

// Question 2 : Will this work? Explain.
const user = {
  name: "Sam",
  age: 22,
};
user.age = 23;
console.log(user.age);

/*
> Answer here :-
23
Yes , it will work because const doesn't make object immutable. 
*/

// Question 3 : Write the exact output?
console.log(typeof null);
console.log(typeof []);
console.log(typeof 100n);
console.log(typeof undefined);

/*
> Answer here :-
object (due to legacy JavaScript Bug)
object (to check array we have to use Array.isArray([]))
bigint
undefined
*/

// Question 4 : Write the exact output?
let a = "10";
let b = 10;

console.log(a === b);
console.log(a == b);

/*
> Answer here :-
false (=== → compares without type coercion.)
true (== performs type coercion in certain situations before comparing.)
*/

// ## Section B : Find the mistakes
/*
Identify every issue and explain why it occurs.
const username;
let age = 22;
let age = 23;

const steps = 10000;
steps = 12000
*/ 

/*
> Answer here :-
There are three issue i can find 
1st : const username;
- When we declare const we have to initialize it as well.

2nd : let age = 22; let age = 23;
- We cannot redeclared the same variable with let.
- It can be done with var but let doesn't approve redeclaration we can reassign it.

3rd : const steps = 10000; steps = 12000
- const also doesn't approve the redeclaration as well as reassign.
- we can only bind a variable with const at the time of declaration also we have to initialize it as well.  
*/

// ## Section C : Practical Reasoning

/*
We are designing a user profile for fitness management application.

Which data type would we choose for each property?
-------------------------------------------------
| Property                            | Example |
|-------------------------------------|---------|
| Username                            | Savi    |
|-------------------------------------|---------|
| Weight                              | 80.5    |
|-------------------------------------|---------|
| Daily Steps                         | 10000   |
|-------------------------------------|---------|
| Is premium member?                  | true    |
|-------------------------------------|---------|
| Selected Exercise(nothing selected) | ?       |
|-------------------------------------|---------|
| User's previous weight records      | ?       |
-------------------------------------------------
Explain your choice
*/ 

/*
> Answer here :-
---------------------------------------------------
| Property                            | Data Type |
|-------------------------------------|-----------|
| Username                            | String    |
|-------------------------------------|-----------|
| Weight                              | Number    |
|-------------------------------------|-----------|
| Daily Steps                         | Number    |
|-------------------------------------|-----------|
| Is premium member?                  | Boolean   |
|-------------------------------------|-----------|
| Selected Exercise(nothing selected) | Null      |
|-------------------------------------|-----------|
| User's previous weight records      | Arrays    |
---------------------------------------------------

*/
