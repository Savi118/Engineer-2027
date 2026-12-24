/*
---------------------------------------------------------
# 01-String & Text Processing Implementation Assessment |
---------------------------------------------------------

## Mini-project: Skill Profile Processor
You're building a small text-processing module for a developer profile application.

A user enters their skills as a comma-separated string:
------------------------------------------------------------------
| const rawSkills = " JavaScript, PYTHON, React, Node.js, SQL "; |
------------------------------------------------------------------


Your program must process this input and produce a clean, consistent result.

* Requirements
1. Remove unnecessary surrounding whitespace.
2. Split the input into individual skills.
3. Remove whitespace around each skill.
4. Convert every skill to lowercase.
5. Remove empty entries.
6. Check whether "javascript" exists.
7. Join the final skills using " | ".

* Expected output:
-------------------------------------------------------
| Skills: javascript | python | react | node.js | sql |
| JavaScript found: true                              |
-------------------------------------------------------

## Important edge case
Consider this input:
--------------------------------------------------------
| const rawSkills = " JavaScript, , Python,, React, "; |
--------------------------------------------------------
After processing, empty entries should not remain.

Expected array:
-------------------------------------
| ["javascript", "python", "react"] |
-------------------------------------

* Think carefully about the order of operations:
- split() separates the input.
- map() normalizes individual elements.
- filter() removes invalid or empty entries.
- includes() checks for a particular skill.
- join() creates the final formatted string.

* Implementation constraints
- Write the implementation yourself.
- You may use functions to separate responsibilities.
- Don't use regular expressions for this exercise.
- Don't use external libraries.
- Handle an input containing only whitespace or commas.
- Keep the original rawSkills unchanged.

*/

const rawSkills = " JavaScript, PYTHON, React, Node.js, SQL ";

function isString(str) {
  return typeof str === "string";
}

function trimSkills(str) {
  return str.trim();
}

function splitSkills(str) {
  return str
    .split(",")
    .map((skill) => skill.trim().toLowerCase())
    .filter(Boolean);
}

function joinSkills(arr) {
  return arr.join(" | ");
}

function hasSkill(arr, skill) {
  return arr.includes(skill);
}

function outputGenerator(str) {
  if (!isString(str)) {
    console.log("Input must be a string.");
    return;
  }
  const skillsArray = splitSkills(trimSkills(str));
  const skills = joinSkills(skillsArray);
  const hasJavaScript = hasSkill(skillsArray, "javascript");

  return {
    skills: skillsArray,
    formattedSkills: skills,
    isJavaScriptFound: hasJavaScript,
  };
}

const edgeCase = " JavaScript, , Python,, React, ";

// console.log(outputGenerator(rawSkills));
// console.log(outputGenerator(edgeCase));
console.log(outputGenerator(" , , "));

/*
 ## Assessment Questions
Answer these three questions:
1. Why is returning an object more reusable than logging the result directly?
- Because if we want to use data in more of processing storing it and returning as an object is better way rather than just logging the result directly.

2. What should outputGenerator(" , , ") return, and why?
- { skills: [], formattedSkills: '', isJavaScriptFound: false }
Because trim remove the spaces from beginning and end and after that splitSkills also remove the empty space in between those commas.

3. What should happen when outputGenerator(123) is called? Should it return undefined, null, or a structured error object? Explain your choice.
It would return a error now but it should return a structured error object rather than just a log.

*/
