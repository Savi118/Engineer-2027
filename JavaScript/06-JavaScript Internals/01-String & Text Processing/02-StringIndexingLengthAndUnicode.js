/*
---------------------------------------
# String Indexing, Length and Unicode |
---------------------------------------

We have learned:
- Strings are primitive values.
- JavaScript provides indexing and a .length property.

## String indexing
JavaScript strings use zero-based indexing, just like array.
-----------------------------------
| const language = "JavaScript";  |
|                                 |
| console.log(language[0]);  // J |
| console.log(language[1]);  // a |
| console.log(language[2]);  // v |
| console.log(language[3]);  // a |
-----------------------------------
Each accessible positions has an index.

---------------------------------------------------
| String: "CODE"                                  |
| ----------- ----------- ----------- ----------- |
| |    C    | |    O    | |    D    | |    E    | |
| | Index 0 | | Index 1 | | Index 2 | | Index 3 | |
| ----------- ----------- ----------- ----------- |
| Indexing starts at zero, not one.               |
---------------------------------------------------

We can also access characters using .charAt():
------------------------------------------
| const language = "JavaScript";         |
|                                        |
| console.log(language.charAt(0));  // J |
| console.log(language.charAt(4));  // S |
------------------------------------------
Both language[0] and language.charAt(0) access the character at index zero.

> [!IMPORTANT]
> There is a small difference when the index is out of range:
-----------------------------------------------
| const name = "Alex";                        |
|                                             |
| console.log(name[10]);         // undefined |
| console.log(name.charAt(10));  // ""        |
-----------------------------------------------
> - Bracket indexing returns undefined
> - charAt() returns an empty string.

## Understading .length
The .length property returns the number of UTF-16 code units in a string.

For ordinary English text, this usually matches the number of visible characters.
-----------------------------------
| const name = "Savi";            |
| console.log(name.length);  // 4 |
-----------------------------------
But this becomes more interesting with unicode.

> [!IMPORTANT]
> JavaScript strings are represented using UTF-16 encoding.

## What is Unicode?
Computer store data as binary. 
But how does a computer represent characters from different languages?
- English: A
- Hindi: अ
- Japanese: あ
- Emoji: 😀

We need a standardized system to represent characters across different writing systems.
That system is Unicode.

Unicode assigns code points to characters and symbols.
----------------------------------
| Character | Unicode code point |    
|-----------|---------------------
| A         | U+0041             |
| अ        | U+0905              |
| あ        | U+3042              |
| 😀       | U+1F600             |
----------------------------------
A Unicode code point is a number identifying a character or symbol in the Unicode standard.

## UTF-16 and JavaScript strings
JavaScript uses UTF-16 code units to represent strings.

Most common English characters use one UTF-16 code unit.

However, some Unicode points require two UTF-16 code units.
These are called surrogate pairs.

Consider:
-------------------------------------
| const letter = "A";               |     
| const emoji = "😀";              |
| console.log(letter.length);  // 1 |
| console.log(emoji.length);   // 2 |
-------------------------------------
Why does the emoji have a length of 2?
Because this particular emoji is represented using a surrogate pair: two UTF-16 code units.
----------------------------------------------------
| Comparing UTF-16 representation                  |
| A                                                |
| ------------------------------------             |
| |                 A                |             |
| |              U+0041              |             |
| ------------------------------------             |
| 😀                                 2 code units |
| ------------------ -----------------             |
| |      D83D      | |     DE00      |             |
| | High surrogate | | Low surrogate |             |
| ------------------ -----------------             |
| These two code units together represent U+1F600. |
----------------------------------------------------

We can inspect UTF-16 code units with .charCodeAt():
-----------------------------------------------
| const emoji = "😀";                        |
|                                             |
| console.log(emoji.charCodeAt(0));  // 55357 |
| console.log(emoji.charCodeAt(1));  // 56832 |
-----------------------------------------------
And inspect the Unicode point with .codePointAt():
------------------------------------------------
| console.log(emoji.codePointAt(0)); // 128512 |
------------------------------------------------

The distinction:
- charCodeAt() returns a UTF-16 code unit. 
- codePointAt() returns the Unicode code point beginning at the specified index.

## Why indexing can become confusing
Consider:
---------------------------------
| const emoji = "😀";          |
|                               |
| console.log(emoji[0]);        |          
| console.log(emoji[1]);        |
| console.log(emoji[0].length); |
---------------------------------
We might expect the first expression to return the complete emoji.

It doesn't.

Each indexed position accesses one UTF-16 code unit.
Since the emoji uses two code units, the individual results are isolated surrogate halves.
This is why .length and ordinary indexing do not always correspond to the number of visible characters.

## Iterating over Unicode code points
JavaScript provides for...of to iterate over strings by Unicode point rather than individual UTF-16 code units.
-----------------------------------
| const text = "A😀B";           |
|                                 |
| for (const character of text) { |
|   console.log(character);       |
| }                               |
-----------------------------------
Output:
-------
| A   |
| 😀 |
| B   |
-------

Compare that with an indexed loop:
-------------------------------------------
| const text = "A😀B";                   |
|                                         |
| for (let i = 0; i < text.length; i++) { |
|   console.log(text[i]);                 |
| }                                       |
-------------------------------------------
The indexed loop processes UTF-16 code units, so the emoji is split into two individual surrogate halves.

> [!IMPORTANT]
> for...of handles surrogate pairs correctly.
> But it does not necessarily return complete user-perceived characters.
> Some visible characters consist of multiple Unicode code points, such as certain combined emoji or letters with combining marks.
> We'll leave grapheme-cluster handling for a later advanced topic.

> [!ENGINEERING]
> Imagine building a username validation system.
---------------------------------
| const username = "Savi😀";   |
| console.log(username.length); |
---------------------------------
> If our application says username must contain between 5 and 10 characters.
> What does that length mean?
> It could mean:
> - UTF-16 code units.
> - Unicode code points.
> - User-perceived characters (grapheme clusters).
> Those are different measurements.
> The application must define what it means by a character limit.

> [!REMEMBER]
> JavaScript's string indexing model is based on UTF-16 code units, not human-perceived characters.

*/

// Understanding assessment
// Don't execute these snippets before predicting their results.

// Q1. Indexing
{
  const name = "JavaScript";

  console.log(name[0]);
  console.log(name[4]);
  console.log(name[10]);
  console.log(name.charAt(10));
}

/*
Answer here :
J
S
undefined
""
*/

// Q2. Length
{
  const first = "Hello";
  const second = "😀";

  console.log(first.length);
  console.log(second.length);
}
// Why are the results different?

/*
Answer here :
5
2
Because .length counts UTF-16 code units and emojis are represented using a surrogate pair(two UTF-16 code units).
*/

// Q3. Unicode
{
  const emoji = "😀";

  console.log(emoji.charCodeAt(0));
  console.log(emoji.charCodeAt(1));
  console.log(emoji.codePointAt(0));
}
// Explain what each method returns.

/*
Answer here :
55357
56832
128512

.charCodeAt(0) and .charCodeAt(1) returns the UTF-16 code unit assigned to them.
.codePointAt(0) returns Unicode code point.
*/

// Q4. Iteration
{
  const text = "A😀B";

  console.log(text.length);

  let count = 0;

  for (const character of text) {
    count++;
  }

  console.log(count);
}
// Predict both outputs and explain why they differ.

/*
Answer here :
4
3

.length returns the count of UTF-16 code units.
While for...of iterates over Unicode code points that's why it return 3 only.

*/

/*
Q5. Conceptual reasoning

Why does JavaScript use UTF-16 code units for string indexing instead of treating every visible character as one index?
- To identify the characters of string stored inside memory and helped them to recognize and differenciate between them. JavaScript indexes strings by UTF-16 code units due to a mix of 1995 historical timing and O(1) performance constraints.

*/
/*
Q6. Engineering scenario

Suppose you're building a username system that accepts emojis.
Would you use .length directly to enforce a maximum of 10 visible characters?
Explain the problem and suggest a better approach.
- No .length count UTF-16 code units and it causes invalid approach to enforce the rules.
Instead of using .length we can use some built-in JavaScript API Intl.Segmenter, i still don't know about it because still in the learning process in upcoming notes we will figure out.
Example code:
--------------------------------------------------------
| const segmenter = new Intl.Segmenter("en", {         |
|   granularity: "grapheme"                            |
| });                                                  |
|                                                      |
| const username = "😀";                              |
|                                                      |
| const characters = [...segmenter.segment(username)]; |
| console.log(characters.length);                      |
--------------------------------------------------------

*/
