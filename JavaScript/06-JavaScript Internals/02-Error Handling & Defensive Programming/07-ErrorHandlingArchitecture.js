/*
-------------------------------
# Error Handling Architecture |
-------------------------------

Now we're moving from individual error-handling techniques to architectural decisions.

## Where should errors be handled?
Consider the application flow:
--------------------
| User Input       |
|     ↓            |
| Input Validation |
|     ↓            |
| Business Logic   |
|     ↓            |
| Database         |
|     ↓            |
| Response         |
--------------------

Each layer has different responsibilities.
----------------------------------------------------------------------
| Layer                | Responsibility                              |
|----------------------|---------------------------------------------|
| Input validation     | Reject invalid input                        |
|----------------------|---------------------------------------------|
| Business logic       | Enforce application rules                   |
|----------------------|---------------------------------------------|
| Database layer       | Handle database operation failures          |
|----------------------|---------------------------------------------|
| Application boundary | Convert failures into appropriate responses |
----------------------------------------------------------------------

A common mistake is putting try...catch around everything.

> [!EXAMPLE]
------------------------------------------------
| try {                                        |
|   const result = calculateDiscount(100, 10); |
|   console.log(result);                       |
| } catch (error) {                            |
|   console.log("Something went wrong");       |
| }                                            |
------------------------------------------------
> If calculateDiscount() uses structured validation results and doesn't throw, this try...catch adds no value.

> [!ENGINEERING]
> Handle an error where you have enough information to respond meaningfully.

## Handle locally or propagate?
Imagine a function:
-----------------------------------
| function getUser(id) {          |
|   return database.findUser(id); |
| }                               |
-----------------------------------

Suppose the database operation fails.

We have two broad choices:

* Option A - Handle locally
- Catch the error inside getUser() and return a fallback result.

* Option B - Propagate
- Allow the exception to travel to the calling layer, which decides what to do.

Neight is universally correct.

> [!EXAMPLE]
> A repository layer may propagate database errors so a service layer can decide whether retrying or returning a failure is appropriate.
> Avoid swallowing exceptions silently.

## Don't hide errors
Consider:
---------------------
| try {             |
|   saveUser(user); |
| } catch (error) { |
|   // Do nothing   |
| }                 |
---------------------
This is dangerous.

The application may behave as if saving succeeded even though it failed.

A better approach is to handle the failure explicitly or propogate it:
-----------------------------------------------------------
| try {                                                   |
|   saveUser(user);                                       |
| } catch (error) {                                       |
|   console.error("Unable to save user:", error.message); |
|   throw error;                                          |
| }                                                       |
-----------------------------------------------------------
This example logs and rethrows the original exception.

> [!ENGINEERING]
> In a real application, logging and user-facing error reporting should be designed separately so internal details aren't exposed to users.

## Error handling in async functions
This is particularly important for backend engineering.

Consider:
---------------------------------------------------
| async function getUser() {                      |
|   const response = await fetch("/api/users/1"); |
|   return response.json();                       |
| }                                               |
---------------------------------------------------
An async function returns a Promise.
If an exception occurs inside it, the Promise becomes rejected.

We can handle it using try...catch:
-----------------------------------------------------
| async function getUser() {                        |
|   try {                                           |
|     const response = await fetch("/api/users/1"); |
|     return response.json();                       |
|   } catch (error) {                               |
|     console.log(error);                           |
|     throw error;                                  |
|   }                                               |
| }                                                 |
-----------------------------------------------------

> [!IMPORTANT]
> fetch() does not reject simply because the server returns an HTTP error status such as 404 or 500.
> We generally need to inspect response.ok and handle unsuccessful HTTP response explicitly.

*/

// Exercise
// Consider this simplified application:
{
  function validateUser(user) {
    if (!user.name) {
      throw new Error("Name is required.");
    }

    return true;
  }

  function saveUser(user) {
    validateUser(user);

    // Imagine a database operation here.
    console.log("User saved.");
  }

  function registerUser(user) {
    try {
      saveUser(user);
    } catch (error) {
      console.log("Registration failed:", error.message);
    }
  }
}

/*
Answer these questions:
1. Which function is responsible for validation?
- validateUser() is responsible for validation.

2. Which function performs the saving operation?
- saveUser() performs the saving operation.

3. Which function handles the exception?
- registerUser() handles the exception.

4. If the database operation throws an error, how does it reach registerUser()?
- It propagates after catching error and go through saveUser() to registerUser()'s catch block then it handled by it.

5. Would you put another try...catch inside saveUser()? Why or why not?
- No i wouldn't put it there because at the end it going to propagate through it and registerUser going to handle it putting so many try...catch doesn't going to make application smmoth.

6. What could happen if every function silently catches and ignores errors?
- It would be senseless and definitely a wrong ideas because it would not give us the result we wanted and also it completely ditch the wrong data and give a ok response which makes application looks alike workless software which do nothing but just give ok response on anything.

*/
