/**
 * 🎯 Day 3 Goals
    By the end of today, you should be comfortable with:
        Function parameter and return types
        Optional/default parameters
        Function types
        Callbacks
        Function overloads
        Generic functions
        Generic constraints
        Multiple generic parameters
        any vs unknown
        Type narrowing with unknown
        Why unknown is usually safer than any
        Applying all of this to real backend/full-stack code

    We'll also solve a coding problem today.
 * 
*/

// 1. typescript lets us describe exactly what goes into and comes out of a function.

function add(a: number, b: number): number {
    return a + b;
}

// 2. Optional Parameters, here ? is represented as optional parameter
// which means it can be undefined or string
function greet(name: string, greeting?: string): string {
    return greeting ? `${greeting}, ${name}` : `Hello, ${name}`;
}

// now both are valid
greet("Priyesh");
greet("Priyesh", "Good morning");

// 3. Default Parameters, here we are providing default value to greeting parameter
function greetWithDefault(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}`;
}

greetWithDefault("Priyesh");

// but below would be unsafe, and we need to narrow it down.
function greetOptional(name: string, greeting?: string): string {
    // as greeting could be undefined | string, we need to check it first
    // return greeting?.toLowerCase();
    return greeting ? greeting.toLowerCase() : "Hello";

}

// 4. Function Types, we can describe a function itself as a type
let addNumbers: (a: number, b: number) => number;

// Now add can hold only a function matching that signature.
addNumbers = (x, y) => x + y;
addNumbers = (x, y) => x - y;
addNumbers = (x, y) => x * y;

// but not below, as it doesn't match the signature and return string
//addNumbers = (x, y) => `${x}${y}`;

// Callbacks, this becomes very usefull when working with callbacks.
function calculate(a: number,
    b: number,
    operation: (x: number, y: number) => number
): number {
    return operation(a, b);
}

calculate(5, 3, (x, y) => x + y); // 8
calculate(5, 3, (x, y) => x - y); // 2
calculate(5, 3, (x, y) => x * y); // 15
calculate(6, 3, (x, y) => x / y); // 2

// In real world we will see this pattern a lot, 
// for example in array methods like map, filter, reduce etc.
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((num) => num * 2);
// typescript infers that num is a number, so we don't need to specify or annotate it explicitly.

// 5. Function Overloads, we can have multiple signatures for a function,
// and typescript will pick the right one based on the arguments passed.
function format(value: string): string;
function format(value: number): string;

function format(value: string | number): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else {
        return value.toFixed(2);
    }
}

format("hello"); // "HELLO"
format(3.14159); // "3.14"
// we may encounter this pattern in libraries and APIs.

// 6. Generics, this is very important concept in typescript,
//  it allows us to create reusable components and functions that can work with any data type.
// Imagine this function

// works for strings
// function identity(arg: string): string {
//     return arg;
// }

// works for numbers
// function identity(arg: number): number {
//     return arg;
// }

// could we use any? yes, but will lose type safety, so we can use generics instead.
function identity<T>(arg: T): T {
    return arg;
}

identity("hello"); // string
identity(42); // number
identity(true); // boolean

// T is a type parameter, it basically means, 
// "I don't know what type this is yet, tell me when you call the function, i'll preserve it."

// 7. Generic Arrays, consider
function getFirst(arr: any[]): any {
    return arr[0];
}

// Bad practice, as we lose type safety, so we can use generics instead.
function getFirstGeneric<T>(arr: T[]): T {
    return arr[0];
}

// Now
const firstNumber = getFirstGeneric([1, 2, 3]); // number
const firstString = getFirstGeneric(["a", "b", "c"]); // string
// This is the most usefull pattern in typescript and we will use it alot.

// 8. Multiple Generic Parameters, we can have multiple type parameters in a function.
function pair<T, U>(a: T, b: U): [T, U] {
    return [a, b]
}

pair("age", 32);
pair(100, true);

// 9. Generic constraints, this is where generics, become really powerfull
// suppose we want a function that returns the length of something.
// We can't simply do:

// function getLength<T>(val: T): number {
//     return val?.length; --> // NonNullable<T>
// }

// Because T could be number, boolean, object and they do not necessarily have .length
// We can constrain T:
function getLength<T extends {length: number}>(
    val: T
): number {
    return val.length;
}

getLength("Priyesh");
getLength([1, 2, 3]);
getLength({ length: 10 })
// getLength({ len: 10 })
// getLength(123); because number dosen't specify length.

// Important mental model: <T> --> anything
// <T extends something> --> anything that satisfies something

// 10. any vs unknown, this is most important interview topic
let value: any = "hello";
value.toUppercase();
value.foo.bar.baz();
value()
// basically typescript says do whatever you want, 
// which is dangerous, and we lose typescript's protection.

let val: unknown = "hello";

//val.toUppercase();
// Not allowed, as typescript is not sure if val is string or number or anything else.
// we must need to prove it

if (typeof val === "string") {
    val.toUpperCase()
}

// key difference, any --> trust me, unkonwn --> prove it to me

// 11. unkonwn in real backend code, when dealing with backend data
async function datafetch() {
    const response = await fetch("someurl");
    const data: unknown = await response.json();
    //we should not blindly assume --> data.users, because external api may return anything
    // instead validate/narrow it down.
    if(typeof data === 'object' && data !== null && "users" in data) {
        console.log(data.users);
    }
}
// In production applications, we'll eventually go further and use runtime validation libraries,
// such as Zod. That's an important bridge,
// between today's TypeScript and our future Node.js backend/API development.

/**
 * Day 3: Mental Model
 * FUNCTIONS
   │
   ├── parameters
   ├── return types
   ├── callbacks
   └── overloads
          │
          ↓
       GENERICS
          │
          ├── <T>
          ├── <T, U>
          └── constraints
                 │
                 ↓
          TYPE SAFETY
                 │
           ┌─────┴─────┐
           ↓           ↓
          any       unknown
           │           │
      "trust me"   "prove it"
 */

/**
 * Q&A
 * 1. What problem do generics solve?
 * Ans: Generics allow us to write reusable,
 *      type-safe code where the exact type is determined when the function, class, or type is used.
 * 
 * 2. Generics vs any
 * Ans: Generics preserve type information; any discards type safety.
 * 
 * 3. <T extends Something>
 * Ans: <T extends Something> puts a constraint on T.
 *      T can be any type that satisfies the structure of Something.
 * Example: function getLength<T extends { length: number }>(value: T)
 * Means: T must have a length property whose value is a number.
 * 
 * 4. any vs unknown
 * Ans: any = do whatever you want; unknown = prove it to me
 * 
 * 5. Why is unknown safer?
 * Ans: Because typescript forces us to narrow it before performing type-specific operations.
 * 
 * 6. How do you narrow unknown?
 * Ans: typeof, instanceof, in and custom type gaurd.
 * 
 * 7. Function type
 * Ans: A function type simply describes: parameters → return type
 * Example: type MathOperation = (
                a: number,
                b: number
            ) => number;

        Then --
        const add: MathOperation = (a, b) => a + b;
        const multiply: MathOperation = (a, b) => a * b;

    Notice that no overload is involved here.
    That's just a reusable function type.

8. Callback
Ans: A callback is a function passed as an argument to another function.

9. Function overloads
Ans: Function overloads allow us to define multiple valid call signatures
     for the same function while providing a single implementation.
Example:
    function format(value: string): string;
    function format(value: number): string;

    function format(value: string | number): string {
        if (typeof value === "string") {
            return value.toUpperCase();
        }
        return value.toFixed(2);
    }

    Important part is:
    multiple signatures
        ↓
    one implementation
    
 */