/*
------------
# Question |
------------ 

> Answer these question in own words.

1. What is a loop, and what is iteration?
- Loop is a programming structure which repeatedly execute a block of code on a certain condition. An iteration is one complete execution of a loop's body.

2. Why do programs need loops?
- To execute task in a program which we have to repeat multiple times so it make easy to run it by a loop.

3. What are the four common components of a loop?
- For a typical counter-controlled for loop:
- Initialization: establishes the starting state.
- Condition: determines whether another iteration should begin.
- Body: the instructions executed during each iteration.
- Update: changes the state, often moving the loop toward termination.
These are common components, not universal requirements for every loop. 


4. What is the difference between while and do...while?
- Both loop are identical and work same just one difference is that while loop check the condition and then run from start to end and do while first execute the loop body for first time and then check for condition if its true then it will execute next time otherwise it terminated but it will run 1 time for sure.

5. Why can a while loop execute zero times?
- Its because while loop check for a condition first if the condition is false it will never run even if its the first iteration.

6. Why does a do...while loop execute at least once?
- do...while first execute the loop body and then check the condition for first time and if condition is false it terminates or if condition is true then it will execute again. Either way it will execute the loop body at least once.

7. Explain initialization, condition, and update in a for loop.
- Initialization is the state where we declare a variable for counter or conditions checking.
Condition - A condition is expression which determines whether the loop execute or not.
Update - A counter for updating the initialization or value so the loop condition can become false after completing the required task and it doesn't turned into a infinite loop.   

8. What is the difference between break and continue?
- Between iteration of loop break terminates the loop and exits from there. But continue just skip that iteration and move forward to next iteration.  

9. Why can continue cause an infinite loop in a while loop?
- Sometimes continue cause infinite loop when it implemented before the counter. it makes program to skip the counter so condition became truthy after every iteration. 

10. What is a nested loop?
- A loop inside another loop is called nested loop.


11. If an outer loop runs 5 times and an inner loop runs 4 times per outer iteration, how many times does the inner body execute?
- 20 times.


12. What is an infinite loop, and what are common causes?
- An infinite loop is a loop that does not terminate under its current execution conditions.
Common causes:
- The condition never becomes false.
- The update is missing.
- The update moves away from the termination condition.
- The loop state never changes in a way that affects termination.

Sometimes infinite loops are intentional, such as event-processing loops in servers.
*/
