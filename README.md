# Javascript, Typescript and HTML

### Getting started

Make sure you have an up to date version of [Nodejs](https://nodejs.org/en/download/) installed


Open a terminal and install the project dependencies
```bash
# Install dependencies
npm install

```

Here are the primary goals for this assignment:
- Practice ES6 module, `export` and then using them with `import`
- Practice using Types with Typescript
- Practice string-literals ( and a sneak peek at some neat dynamic reactive programming using Lit-html  )
- Learn how to read test output and make changes needed to get the tests to pass

When you make changes, you'll need to remember to rebuild and test them
```bash
# Build the library
npm run build

# Run the tests
npm test
```

Compiled files are output in a folder called `dist`

## Part 1: `math-utils`

The goal is to create a small utility library that exports five pure functions :

```typescript
sum(numbers: number[]): number // – total of all elements
max(numbers: number[]): number // – largest element
min(numbers: number[]): number // – smallest element
average(numbers: number[]): number // – mean of the array
median(numbers: number[]): number// – middle value (or average of the two middle values for even‑length arrays)
```

Each of these functions should be exported so that the tests can import and use these. These functions should be defined in `math-utils/src/index.ts`

Read the test Error Output carefully, it will tell you what kind of output or Error text it was expecting

Eg:
```bash
 PASS  user-roles/tests/index.test.ts
 FAIL  math-utils/tests/index.test.ts
  ● math-utils › max of array

    expect(received).toThrow(expected)

    Expected substring: "max requires at least one element"

    Received function did not throw

      12 |   test('max of array', () => {
      ...
    > 14 |     expect(() => max([])).toThrow('max requires at least one element');
         |                           ^
      15 |   });

      at Object.<anonymous> (math-utils/tests/index.test.ts:14:27)
```

This test is saying it expected an Error to be thrown with the text `"max requires at least one element"` when an empty array is input.


Another example:
```bash
 PASS  user-roles/tests/index.test.ts
 FAIL  math-utils/tests/index.test.ts
  ● Test suite failed to run

    math-utils/tests/index.test.ts:1:10 - error TS2459: Module '"../src"' declares 'sum' locally, but it is not exported.    

    1 import { sum, max, min, average, median } from '../src';
               ~~~

      math-utils/src/index.ts:1:10
        1 function sum(numbers: number[]): number {
                   ~~~
        'sum' is declared here.
```

This is telling us it's trying to import an object named `sum` which wasn't defined or possibly just not exported in `../src/index.ts`.

To fix this you'd need to make sure you added `export function sum(numbers: number[]): number`

### Observe and Screenshot:
- Create a file in `math-utils/src/scratch.ts` next to `math-utils/src/index.ts`
- import your `sum` function and sum the numbers 1-6. 
- what happens when you change the number `6` to `"6"`?

--- 

## Part 2: `user-roles`

The goal is to create a small library of interfaces. We want a bunch of users, with some core, shared properties on a base interface, and then specialized properties on unique interfaces.

We'll want an `IUser` interface with string properties for
- `id`
- `name`
- `email`

We'll need an `IAdmin` interface which _**is**_ an `IUser`, but adds an array of permissions, which are strings
- `permissions`

We'll need an `IStudent` interface which _**is**_ an `IUser`, but adds a major, which is a string, and a gpa, which is a number
- `major`
- `gpa`

Lastly, we'll want a GenericUserList class which will allow for any generic type `T`, so long as it extends or is an `IUser`.

This class will have 3 functions:
- `add(item: T)` - adds items to a private list
- `getAll(): T[]` - returns an array of `T` typed items
- `findById(id: string): T | undefined` - given a string Id, it will return the item if found, or `undefined` when it can't be found


### Observe and Screenshot:
- Create a file in `user-roles/src/scratch.ts` next to `user-roles/src/index.ts`
- import all your interfaces and the generic list
```typescript
import { IAdmin, IProfessor, IStudent, GenericUserList, IUser } from './';
```
- Add one of each user type to the list
- Observe what happens when you add an `IUser`
 ```typescript
  const user: IUser = {
    name: "Test User",
    id: "12",
    email: "example"
  }
  ```
- Observe what happens if you use the same object, but drop the `IUser` type.
- Observe what happens if you remove the `id` property

---

## Part 3: String Literals - \`${animalName}\`

Recall that inside a string literal, you can access the values of variables and perform javascript functions. LitHTML provides us with an html literal which is essentially just a string-literal, in which to write valid HTML.

Inside this text, we can access variables and perform actions on arrays like:

```javascript
const favoriteThings = ['cats','dogs','tractors','programming'];

const name = "Eric"

return html`
<h1>Welcome ${ name }!</h1>
<p>Here are a few of your favorite things!</p>
<ul>
  ${ favoriteThings.map( (thing) => {
    return html`
      <li>${ thing }</li>
    `;}
    )
  }
</ul>`;

```

you'll need to have completed [Part 1](#part-1-math-utils) for this to work. Be sure to install the [Live Preview - VS Code Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode.live-server) as well as the [lit-html](https://marketplace.visualstudio.com/items?itemName=bierner.lit-html) extensions in VSCode

open `index.html` and at the top you should have a `show preview` icon. This will host this webpage and show live changes.

To complete this last part, you'll need to access the variable values in the string-literals, as well as `map` each user in the user-list into 
```javascript
<user-card .user=${currentUser}>
  <p>possibly something cool in here</p>
</user-card>
```

A successful implementation will look like this:
![Success](success.jpg)