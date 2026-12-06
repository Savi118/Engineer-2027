/*
------------
# Question |
------------ 

> Answer these question in own words.

1. What is control flow, and why do programs need it?
- Control flow determines the order in which statements execute. Programs needs because it includes sequential execution, decisions, repetition, and function calls.

2. What happens when an if condition evaluates to a falsy value?
- On that time if block skip and program goes to the else branch if an else exists. Otherwise, execution continues after the conditional.

3. What's the difference between if...else and if...else if...else?
- if...else determines a single conditons to execute task,either if blocks evaluate truthy then it executes or if blocks evaluates falsy it executes else block of code. But in if...else if...else we can evaluates multiple conditions like checking the various ranges of numeric data or checking the marks of exams and so on, in this if first if evaluates falsy it goes to else if branch and it going on and if none of those if and else if branch evaluates truthy in last it executes else branch.

4. What's the difference between two independent if statements and an if...else if chain?
- Two independent if statements needed when we want to run a block of code only if condition is truthy otherwise we doesn't want to execute anything else and two if can determine different case or situation. while if...else if chain is needed when we have to determine a situation and on same situation with different circumstances like checking grade of students.

5. Why does the order of conditions matter?
- The order of conditions matter because we wanted the first case scenerio to check first if that condition is wrong then goes to second or so on conditions. if we check wrong condition first then maybe the execution will goes wrong. Ordering depends on the intended priority and overlapping conditions.

6. What is a nested conditional?
- A nested conditional is a conditional statement inside another conditional statement.
----------------------------------------------------
| if (condition) { if (condition) else{} } else {} |
----------------------------------------------------

7. When would you choose switch over if...else if?
- When we have to evaluate a situation based on fixed input or choices then we choose switch or if we have to evaluate condition like range of number or comparing inputs then we choose if...else if. 

8. What is fall-through in a switch statement?
- - Fall-through happens when a matching case executes and there is no break, return, or other control transfer preventing execution from continuing into subsequent cases.

9. Why does switch behave differently for 2 and "2"?
- switch use strict equality comparison in which 2 is number and "2" is string that's why they behave different.

10. What makes the ternary operator different from an if statement?
- if is a statement used to control execution. 
While, ternary is an expression that evaluates to a value. It can produce either of two values, including strings, numbers, objects, or function results.

11. Why should we avoid deeply nested ternary expressions?
- It makes uneasy to read or understand code. We should use ternary for single value evaluation or to check or get response in boolean if condition are not to complex. Ternaries aren't restricted to simple value assignments, but deeply nested ones can make the evaluation path difficult to follow.


12. Why is input validation important before running application logic?
- Input validation helps checking whether the value satisfies the application's rules. Validation protects application logic from invalid or unexpected data. 
Validation can involve more than checking types and numeric ranges. It can also involve business rules, formats, required fields, and relationships between values.


*/
