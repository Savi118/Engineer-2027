/*
--------------------------------
# How does JavaScript execute? |
--------------------------------

## Executes Process

JavaScript doesn't execute directly, it takes level of process to execute.

|- Step 1: Source Code
Source code is the human-readable code wriiten by a developer.

|- Step 2: Parsing
The JavaScript engine reads and analyses the source code.
It checks whether the code follows JavaScript's syntax rules.

> [!EXAMPLE]
> This follows JavaScript syntax:
----------------------
| const price = 100; |
----------------------
> This doesn't follows JavaScript syntax:
----------------------
| const = price 100; |
----------------------

> [!IMPORTANT]
> The engine parses valid source code into a structured representation.

|- Step 3: Abstract Syntax Tree (AST)
An Abstract Syntax Tree is a tree-like representation of the syntactic structure of source code.
Instead of treating the program as ordinary text, the engine represents it's components in a structured form.

> [!EXAMPLE]
--------------------------
| const total = 10 + 20; |
--------------------------
> Conceptually, the AST represents:
-------------------------------------------
|          --------------------------     |
|          |  Variable Declaration  |     |
|          --------------------------     |
|                      ↓                  | 
|  -------------------   ---------------- |
|  |  Variable Name  |   |  Expression  | |
|  |-----------------|   |--------------| |
|  |      total      |   |   10 + 20    | |
|  -------------------   ---------------- |
| Simplified conceptual respresentation,  |
| not the complete engine AST.            |
-------------------------------------------

> [!IMPORTANT]
> The AST is useful because the engine can work with structured information instead of repeatedly interpreting raw source text.
> A JavaScript engine converts source code into an Abstract Syntax Tree (AST) because raw text is unstructured and slow for a computer to repeatedly analyze.

|- Step 4: Compilation and Interpretation
People often say JavaScript is an interpreted language.
Modern JavaScript engines are more sophisticated than that.
They use interpretation and compilation techniques.

> [!EXAMPLE]
> Google's V8 engine uses several execution components.
- Ignition: Bytecode interpreter.
- SparkPlug: Baseline compiler.
- Maglev: Optimizing compiler.
- TurboFan: Optimizing compiler.

> [!IMPORTANT]
> JavaScript engines can interpret and compile code, including optimizing frequently executed code.
> Bytecode is an intermediate representation of instructions designed for execution by a virtual machine or interpreter.

|- Step 5: Execution
The engine executes the program.

The output of source code example :
-------
| 300 |
-------

The engine has executed the instructions and produced the result.

> [!IMPORTANT]
> Is this always a strictly linear process?
No.
Parsing, compilation, optimization and execution can interact in more complex ways inside modern engines.

*/

// Source Code Example
const price = 100;
const quantity = 3;

const total = price * quantity;
console.log(total);
