/*
---------------------------------------
# Programming Fundamentals Assessment |
---------------------------------------
*/

// ## Section A : Predict the Output
// Question 1 : Write the exact output and explain the execution order.
console.log("Start");
console.log(10 + 20);
console.log("End");

/*
> Answer here :-
Start
30
End

Start comes first because first console.log print 'Start' then second one prints 30 and then third one print 'End'.It will execute line by line.
*/

// Question 2 : What will be printed? Will 'Hello' appear? Explain why.
function greet() {
  console.log("Hello");
}

console.log("Application Started");

/*
> Answer here :-
Application Started

No, 'Hello' will not appear.
Because in code greet function never called a function runs only when it get called inside code.
*/

// ## Section B : Debugging and reasoning

/* Question 3 : A develop writes JavaScript that uses document.querySelector() inside a normal Node.js script. It produces an error. Explain the underlying reason.

> Answer here :-
document.querySelector() comes from browser enviroment's DOM implementation, and Node.js doesn't provide it by default that why it produces error.
*/

/*
Question 4 : A developer beleives JavaScript is only an interpreted language and cannot be compiled. Is this statement correct? Explain. 

> Answer here :-
JavaScript is not restricted to interpretation. Modern JavaScript engines use interpretation and compilation techniques, including Just-In-Time (JIT) compilation, to execute and optimize code.
*/

// ## Section C : Engineering Thinking

/*
Imagine designing a fitness tracker.
A user add 150 grams of a food item.
Explain how information moves through your application.
- Input
- Processing
- Output
- Storage

Identify which responsibilites involve JavaScript and which may invovle other technologies.

> Answer here :-
Let's we take x food carries 250 kcal per 100 gram.
Then, 
Input - 150 gram
Processing- counting calories on input (150g/100g * 250)
Output- display the output (375 kcal)
Storage - we can store data for history maintaining if user want to see data for a particular date.

Input and Output display can be completed with HTML for input fields and CSS for appearance.
Storage can include other technologies like SQL and NoSQL databases.
Processing is done by JavaScript even accessing all other things like taking input from html to store output in databases is totally done by JavaScript.

*/


