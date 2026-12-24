/*
--------------------------------------
# Input Normalization and Validation |
--------------------------------------

## Raw input vs normalized input
Application frequently receive inconsistent user input.
---------------------------------
| const username1 = "Savi";     |
| const username2 = "  Savi  "; |
| const username3 = "SAVI";     |
---------------------------------
Although these inputs look different, we may want to process them consistently.

We can normalize them:
-------------------------------------------------------
| const normalized1 = username1.trim().toLowerCase(); |
| const normalized2 = username2.trim().toLowerCase(); |
| const normalized3 = username3.trim().toLowerCase(); |
|                                                     |
| console.log(normalized1);  // savi                  |
| console.log(normalized2);  // savi                  |
| console.log(normalized3);  // savi                  |
-------------------------------------------------------
Normalization means transforming input into a consistent representation.

Common normalization operations:
-------------------------------------------------
| Operation                     | Method        |
|-------------------------------|---------------|
| Remove surrounding whitespace | trim()        |
|-------------------------------|---------------|
| Convert to lowercase          | toLowerCase() |
|-------------------------------|---------------|
| Convert to uppercase          | toUpperCase() |
|-------------------------------|---------------|
| Replace unwanted text         | replace()     |
|-------------------------------|---------------|
| Split structured text         | split()       |
-------------------------------------------------

## Why preserve raw input?
Consider:
----------------------------------------------------------
| const rawInput = "  SAVI  ";                         |
| const normalizedInput = rawInput.trim().toLowerCase(); |
|                                                        |
| console.log(rawInput);                                 |
| console.log(normalizedInput);                          |
----------------------------------------------------------
Output:
------------
|   SAVI   |
| savi     |
------------

Keeping both values can be useful:
- rawInput : original user-provided data
- normalizedInput : consistent data used for comparison or processing.

This can help with debugging, audit logs, and displaying the original input when appropriate.

> [!REMEMBER]
> However, avoid storing unnecessary sensitive raw input, particularly passwords or authentication secrets.

## Normalization is not validation
This is an important engineering distinction.

Suppose someone enters:
-------------------------------------------------------------
| const username = "   @@@123   ";                          |
| const normalizedUsername = username.trim().toLowerCase(); |
-------------------------------------------------------------
The normalized result is:
----------
| @@@123 |
----------
The input is normalized, but is it a valid username?
We haven't checked that.

Normalization answers: 
- How should the input be represented consistently?

Validation answers:
- Does the input satisfy the application's requirements?

These are seperate responsibilities.

## Basic input validation

Let's consider a username requirement:
- Must not be empty;
- Must contain at least three characters.
- Must contain no surrounding whitespace after normalization.
------------------------------------------------------------------
| const rawUsername = "  savi  ";                                |
| const username = rawUsername.trim();                           |
|                                                                |
| if (username === "") {                                         |
|   console.log("Username cannot be empty.");                    |
| } else if (username.length < 3) {                              |
|   console.log("Username must contain at least 3 characters."); |
| } else {                                                       |
|   console.log("Username accepted.");                           |
| }                                                              |
------------------------------------------------------------------
Notice that we use trim() before checking the length.
Otherwise, whitespace could incorrectly satisfy the minimum length requirement.

> [!EXAMPLE]
----------------------------------------------
| const username = "   ";                    |
| console.log(username.length);         // 3 |
| console.log(username.trim().length);  // 0 |
----------------------------------------------
> This is why input normalization matters before certain validation checks.

## Basic email validation
Consider:
------------------------------------------------
| const rawEmail = "  USER@EXAMPLE.COM  ";     |
| const email = rawEmail.trim().toLowerCase(); |
|                                              |
| if (email === "") {                          |
|   console.log("Email is required.");         |
| } else if (!email.includes("@")) {           |
|   console.log("Email must contain @.");      |
| } else {                                     |
|   console.log("Basic email check passed");   |
| }                                            |
------------------------------------------------
This is only a basic check.

An email containing abc@ would pass the includes("@") condition even though it isn't a valid email address.
Real email validation requires more robust rules, and ultimately verifying ownership generally requires sending a verification message.

Also, don't blindly lowercase every identifier:
- case sensitivity and normalization rules depend on the system. Email domain names are case-insensitive, while local-part handling has more nuanced standards. 

*/

// Practice
// Try these four questions.

// Question 1 - Normalization
{
  const rawUsername = "   SAKSHAM   ";

  const username = rawUsername.trim().toLowerCase();

  console.log(username);
  console.log(rawUsername);
  console.log(username === "saksham");
}
// Predict the output

/*
Answer here : 
saksham
   SAKSHAM   
true
*/

// Question 2 - Validation
{
  const rawUsername = "   ";

  const username = rawUsername.trim();

  if (username === "") {
    console.log("Empty username");
  } else if (username.length < 3) {
    console.log("Too short");
  } else {
    console.log("Accepted");
  }
}
// What will this program print?
// Explain why checking the length before trimming could produce a different result.

/*
Answer here : 
Empty username

If we check the length before trimming the whitespaces counted itself as a character and it passed the requirements and print Accepted.
*/

// Question 3 - Engineering
/*
 Explain the difference between:
- Normalization
- Validation
Give one practical example of each.
*/
{
  // Answer here
  // Normalization help us to convert data into a consistent form so we can process or comparison that data.
  // Validation is a process in which we check that the given data is valid for our system requirement or not.
  {
    // Example
    // We are designing a username validator in which three major requirements we have:
    // - Username must not be empty.
    // - Username should be 8 characters. (We didn't check for emoji's now so don't try it here.)

    // We are taking three username and we will going to make a function for validation.
    const rawUsername1 = "   ";
    const rawUsername2 = " Sa ";
    const rawUsername3 = " SAVI@123 ";

    // Before making a validation check we need to normalize the input because it can give wrong check to the validation.
    // For example : If rawUsername1 passed to validation checker it first checks for
    // - is it empty or not and it passes false because whitespaces also counted as characters so it's not empty.

    function normalization(input) {
      return input.trim().toLowerCase();
    }

    function validation(input) {
      const username = normalization(input);
      const result = { success: null, error: null };

      if (username === "") {
        result.error = "Username must not be empty.";
        return result;
      } else if (username.length < 8) {
        result.error = "Username is too short.";
        return result;
      } else {
        result.success = "Username accepted.";
        return result;
      }
    }

    function passer(input) {
      const result = validation(input);
      if (result.error !== null) {
        console.log(result.error);
      } else {
        console.log(result.success);
      }
    }

    passer(rawUsername1);
    passer(rawUsername2);
    passer(rawUsername3);
  }
}

// Question 4 - Independent implementation
/*
Write a small program that:
1. Receives a username as a string.
2. Removes surrounding whitespace.
3. Converts it to lowercase.
4. Checks whether it is empty.
5. Checks whether it contains at least three characters.
6. Prints an appropriate result.
You can use a hardcoded string for now. Focus on the processing and validation logic.
*/

{
  // Answer here
  const rawUsername = "  Savi118  ";
  const username = rawUsername.trim().toLowerCase();

  if (username === "") {
    console.log("Empty username");
  } else if (username.length < 3) {
    console.log("Username is too short.");
  } else {
    console.log("Accepted");
  }
}
