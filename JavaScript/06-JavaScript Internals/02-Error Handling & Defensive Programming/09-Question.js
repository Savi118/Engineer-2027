/*
------------
# Question |
------------ 

Q1. What is the fundamental difference between validation and exception handling?
- Validation checks input before processing, while exception handling handles encountered errors. Validation prevents predictable invalid input from entering processing. Exception handling manages failures that occur during execution.

Q2. Consider this code:
--------------------------------------------
| function processUser(user) {             |
|   try {                                  |
|     saveUserToDatabase(user);            |
|   } catch (error) {                      |
|     console.log("Something went wrong"); |
|   }                                      |
| }                                        |
--------------------------------------------
What engineering problem might occur if the error is swallowed like this?
- If an error like this causes silent failures and loss of diagnostic context, it would be unhelpul in debugging program and harder to find solution and problem as well for an engineer and it cost more time and efforts in fixxing or debugging the program.

Q3. Why does finally execute even when a return statement exists inside try?
- JavaScript executes the finally block before completing a pending return or propagating an exception. A return inside finally can override an earlier return or exception, so it should generally be avoided.


Q4. Why did we choose to return structured failure objects from validateRecords() instead of throwing an exception for every invalid record?
- Returning structured result is better if we want to present our data in a form where every keys will be same even if program success or failure. Structured results are easily accessable and can carry multiple things meanwhile throwing an exception for every invalid record will be unstructured data and for every invalid record it would be too much process and time complexity in my opinion. Exceptions aren't inherently unstructured. Custom Error objects can contain structured properties too.

Q5. Suppose your application receives valid data from an API today, but the API starts returning malformed data tomorrow. At which boundary should you validate it, and why?
- We should validate it as soon as we receive them because it will be best to avoid unneccessary processing over wrong or invalid data which causes program failure or multiple errors returns.

*/
