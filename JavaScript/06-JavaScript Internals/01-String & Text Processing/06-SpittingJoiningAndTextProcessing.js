/*
-----------------------------------------
# Spitting, Joining and Text Processing |
-----------------------------------------

## split() - String to array

split() divides a string into mutiple parts using a specified separator and returns an array.

> [!EXAMPLE]
> 1. Comma seperator
------------------------------------------------
| const skills = "JavaScript,Python,Java,SQL"; |
| const slillArray = skills.split(",");        |
|                                              |
| console.log(skillArray);                     |
------------------------------------------------
> Output:
-------------------------------------------
| ["JavaScript", "Python", "Java", "SQL"] |
-------------------------------------------

> 2. Space separator
------------------------------------------
| const sentence = "I love programming"; |
| console.log(sentence.split(" "));      |
------------------------------------------
> Output:
--------------------------------
| ["I", "love", "programming"] |
--------------------------------

> 3. Empty separator
--------------------------------
| const word = "HELLO";        |
| console.log(word.split("")); |
--------------------------------
> Output:
-----------------------------
| ["H", "E", "L", "L", "O"] |
-----------------------------
> An empty separator splits the string into UTF-16 code-unit pieces.
> Be careful: this can split a supplementary Unicode character, such as an emoji, into seperate surrogate halves.

> 4. No seperator
------------------------------
| const text = "JavaScript"; |
| console.log(text.split()); |
------------------------------
> Output:
------------------
| ["JavaScript"] |
------------------
> Without a separator, the entire string becomes one array element.

## join() - Array to string
join() combines array elements into a string using a specified separator.
-----------------------------------------------------------
| const skills = ["JavaScript", "Python", "Java", "SQL"]; |
| console.log(skills.join(","));                          |
-----------------------------------------------------------
Output:
-----------------------------
|JavaScript,Python,Java,SQL |
-----------------------------

Other seperators:
------------------------------------------------
| const numbers = [10, 20, 30];                |
|                                              | 
| console.log(numbers.join("-"));  // 10-20-30 |
| console.log(numbers.join(" "));  // 10 20 30 |
| console.log(numbers.join(""));   // 102030   |
------------------------------------------------
If we don't provide a seperator, join() uses a comma by default.

> [!NOTE]
> null and undefined elements produce empty fields.
-----------------------------------------------
| const values = ["A", null, "C", undefined]; |
| console.log(values.join("-"));  // A--C-    |
-----------------------------------------------

## Understanding the relationship
These methods often work together.
-------------------------------------
| ---------------------------       |
| | Original string         |       |
| | "JavaScript,Python,SQL" |       |
| ---------------------------       |
|             ↓                     |
|          split(,)                 |
| --------------------------------- |
| | Array                         | |
| | ["JavaScript","Python","SQL"] | |
| --------------------------------- |
|                 ↓                 |
|            join(" | ")            |
| -------------------------------   |
| | New string                  |   |
| | "JavaScript | Python | SQL" |   |
| -------------------------------   |
-------------------------------------

> [!EXAMPLE]
---------------------------------------------
| const text = "JavaScript,Python,SQL";     |
|                                           |
| const skills = text.split(",");           |
| const formattedText = skills.join(" | "); |
|                                           |
| console.log(formattedText);               |
| // JavaScript | Python | SQL              |
---------------------------------------------
Neither operation modifies the original string or array.

## Practical text processing
Imagine an application receives a list of user skills:
---------------------------------------------------------
| const rawSkills = " JavaScript, Python , SQL, React "; | 
---------------------------------------------------------
Splitting alone leaves unwanted spaces around some elements.

We can combine split() with map() and trim():
----------------------------------
| const skills = rawSkills       |
|   .split(",")                  |
|   .map(skill => skill.trim()); |
|                                |
| console.log(skills);           |
----------------------------------
Output:
--------------------------------------------
| ["JavaScript", "Python", "SQL", "React"] |
--------------------------------------------

> [!NOTICE]
> The responsibilities:
> - split() separates the data.
> - map() transforms every element.
> - trim() removes surrounding whitespace.

This is a common data-processing pattern.

> [!IMPORTANT]
> This simple approach is suitable for basic comma-separated text, but it is not a complete CSV parser.
> Real CSV files can contain quoted commas, escaped quotes, and line breaks.

*/

// Practice
// Try these questions without executing the code first.

// Question 1 - Output prediction
{
  const text = "apple,banana,mango";

  console.log(text.split(","));
  console.log(text.split("a"));
  console.log(text.split(""));
}
// Explain why the three results differ.

/*
Answer here :
["apple", "banana", "mango"]
["", "pple,b", "n", "n", "m", "ngo"]
["a", "p", "p", "l", "e", ",", "b", "a", "n", "a", "n", "a", ",", "m", "a", "n", "g", "o"]

All results are different because of the seperator we choose to split are different every time.
*/

// Question 2 - Joining
{
  const languages = ["JavaScript", "Python", "Java"];

  console.log(languages.join());
  console.log(languages.join(" "));
  console.log(languages.join("-"));
  console.log(languages.join(""));
}

/*
Answer here :
"JavaScript,Python,Java"
"JavaScript Python Java"
"JavaScript-Python-Java"
"JavaScriptPythonJava"
*/

// Question 3 - Combined processing

// Predict the output
{
  const rawData = "  JS, Python, Java  ";

  const result = rawData
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .join(" | ");

  console.log(result);
  console.log(rawData);
}

/*
Answer here :
"js | python | java"
"  JS, Python, Java  "
*/

// Question 4 - Engineering reasoning

// Suppose an application receives:
{
  const rawInput = "React, Next.js, Node.js";
}
/* 
You need to:
1. Convert it into an array.
2. Remove surrounding whitespace from each element.
3. Convert every skill to lowercase.
4. Join the results using " - ".
Explain the processing sequence and write the code yourself.
*/

{
  // Answer here :
  const rawInput = "React, Next.js, Node.js";

  const skills = rawInput
    .split(",")
    .map((skill) => skill.trim().toLowerCase())
    .join(" - ");

  console.log(skills);
  /* 
  First we use rawInput and split it by comma using .split(",").
  Then we got a array in return, so we transform that array elements using .map() while removing white space from each element and converting it into lowercase.
  After that we use join( - ) to join that array elements and converting it into a new string.
  */
}
