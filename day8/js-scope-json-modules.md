# 📘 Lesson — Scope, JSON, and Modules in JavaScript

> Three topics that beginners often rush past — and then pay for later in React and Node.
> Read top to bottom, type out every example yourself, then do the exercises at the end.

---

# 1. Scope 🔍

**Scope = where a variable can be seen and used.**
JavaScript has three main kinds: **global**, **function**, and **block** scope.

## 1.1 Global scope

A variable declared **outside** any function or block is global — everyone can see it.

```js
const storeName = "Campus Store"; // global

function greet() {
  console.log(`Welcome to ${storeName}`); // ✅ can read globals
}

greet(); // Welcome to Campus Store
console.log(storeName); // ✅ works here too
```

⚠️ Globals feel convenient but become dangerous: any code anywhere can change them,
and in big programs you lose track of *who* changed *what*. Keep globals to a minimum.

## 1.2 Function scope

Variables declared **inside a function** exist only inside that function.

```js
function checkout() {
  const total = 42; // lives ONLY inside checkout
  console.log(total); // ✅ 42
}

checkout();
console.log(total); // ❌ ReferenceError: total is not defined
```

The function is like a room with one-way glass: code inside can look **out**
(read globals), but code outside can never look **in**.

## 1.3 Block scope (`let` and `const`)

A **block** is anything between `{ }` — the body of an `if`, a `for` loop, or even bare braces.
`let` and `const` are trapped inside the block where they're declared.

```js
if (true) {
  const secret = "block only";
  let counter = 1;
  console.log(secret); // ✅
}

console.log(secret); // ❌ ReferenceError
```

This is one big reason we avoid `var`: **`var` ignores blocks.**

```js
if (true) {
  var leaky = "I escaped!";
}
console.log(leaky); // 😱 "I escaped!" — var leaked out of the block
```

Classic interview example — the loop variable:

```js
for (let i = 0; i < 3; i++) { /* ... */ }
console.log(i); // ❌ ReferenceError — good! i stayed in the loop

for (var j = 0; j < 3; j++) { /* ... */ }
console.log(j); // 😱 3 — var leaked out of the loop
```

## 1.4 Nested scope — the "looking outward" rule

Inner scopes can read outer variables. Outer scopes can **never** read inner ones.
When names collide, the **closest** variable wins (this is called *shadowing*).

```js
const level = "global";

function outer() {
  const level = "outer";        // shadows the global one

  function inner() {
    console.log(level);         // "outer" — closest match wins
  }

  inner();
}

outer();
console.log(level); // "global" — untouched
```

JavaScript resolves a name by searching **inside → outward**: current block →
enclosing function → global. First match wins. It never searches inward.

## 1.5 Why scope matters in practice

```js
let cartTotal = 0; // ❌ bad: global state, any function can corrupt it

// ✅ good: keep data locked inside the function that owns it
function calculateTotal(items) {
  let total = 0; // local — nobody outside can touch it
  for (const item of items) {
    total += item.price;
  }
  return total; // share the RESULT, not the variable
}
```

**Rules of thumb**
- Declare variables in the **smallest scope** that works.
- Use `const` by default, `let` when you must reassign, `var` never.
- Functions should communicate through **parameters and return values**, not shared globals.

---

# 2. JSON — `JSON.stringify` & `JSON.parse` 📦

**JSON (JavaScript Object Notation)** is a *text format* for data. It looks like a JS object,
but it is always a **string**. It's how programs save data and send it to each other —
every API you'll ever call speaks JSON.

```json
{
  "name": "Notebook",
  "price": 3.5,
  "tags": ["paper", "school"],
  "inStock": true
}
```

JSON rules (stricter than JS objects):
- Keys **must** be in double quotes
- Strings **must** use double quotes (no `'single'`)
- No comments, no trailing commas, no functions, no `undefined`

## 2.1 `JSON.stringify` — object ➡️ string

Use it to **save or send** data.

```js
const product = { name: "Notebook", price: 3.5, tags: ["paper"] };

const text = JSON.stringify(product);
console.log(text);        // '{"name":"Notebook","price":3.5,"tags":["paper"]}'
console.log(typeof text); // "string" — it's just text now!
```

Pretty-printing with the third argument (number of spaces to indent):

```js
console.log(JSON.stringify(product, null, 2));
// {
//   "name": "Notebook",
//   "price": 3.5,
//   "tags": ["paper"]
// }
```

⚠️ Things that don't survive stringify: functions and `undefined` values are dropped.

```js
const weird = { name: "Pen", buy: () => "buying...", color: undefined };
console.log(JSON.stringify(weird)); // '{"name":"Pen"}' — buy and color vanished
```

## 2.2 `JSON.parse` — string ➡️ object

Use it to **load or receive** data.

```js
const incoming = '{"name":"Notebook","price":3.5,"inStock":true}';

const product = JSON.parse(incoming);
console.log(product.name);      // "Notebook"
console.log(product.price + 1); // 4.5 — it's a real number again
```

⚠️ `JSON.parse` throws an error on invalid JSON — one missing quote and it crashes:

```js
JSON.parse("{name: 'Pen'}"); // ❌ SyntaxError — keys must be double-quoted
```

## 2.3 The round trip

`stringify` and `parse` are opposites. Data should survive the round trip:

```js
const original = { id: 1, items: ["pen", "notebook"], total: 5.49 };

const saved   = JSON.stringify(original); // object → string  (save/send)
const loaded  = JSON.parse(saved);        // string → object  (load/receive)

console.log(loaded.items[1]); // "notebook" ✅
console.log(loaded === original); // false — it's a COPY, a brand-new object
```

That last line matters: the round trip produces a **deep copy**. Handy trick,
and it also explains why two "identical" objects are not `===` to each other.

## 2.4 Where you'll actually use this

| Situation | What you do |
|---|---|
| Saving to `localStorage` (browser) | `localStorage.setItem("cart", JSON.stringify(cart))` |
| Reading from `localStorage` | `JSON.parse(localStorage.getItem("cart"))` |
| Receiving API data (later, with `fetch`) | the response body is JSON text → parsed into objects |
| `package.json`, config files | JSON files you read and edit constantly |

---

# 3. Modules — `import` / `export` 📁

As programs grow, one giant file becomes unreadable. **Modules** let you split code
across files, where each file:
- **exports** the things it wants to share
- **imports** the things it needs
- keeps everything else **private** (module scope — scope again!)

## 3.1 Setup — three ways to "turn on" modules

`import` / `export` only work when JavaScript knows your file **is a module**.
There are three ways to tell it:

**Option A — the `.mjs` extension (simplest, no config)**

Just name your files `store.mjs`, `app.mjs`. Node treats `.mjs` as a module automatically.

```
node app.mjs
```

**Option B — keep normal `.js` files, add one line to `package.json`**

If you'd rather write `store.js` and `app.js`, create a `package.json` in the
project folder containing:

```json
{
  "type": "module"
}
```

Now **every `.js` file in that folder is a module** — same `import`/`export`
syntax, run with `node app.js`. (This is what real projects do; `.mjs` is the
quick way before you've learned npm.)

> Note: it's either/or per project. Pick `.mjs` **or** `"type": "module"` — you
> don't need both. When importing, always write the real file extension:
> `import { x } from "./store.mjs"` must say `.mjs`, not `.js`.

**Option C — in the browser, with one HTML file**

Modules also work in the browser. Mark your entry script with `type="module"`:

```html
<script type="module" src="app.mjs"></script>
```

`app.mjs` can then `import` from other files as usual.
⚠️ Browser modules only load over a server, not double-clicked `file://` pages —
use the **Live Server** extension you installed in Module 1, Section 0.

**What if everything is in ONE file?**

Then you don't need `import`/`export` at all — modules exist to share code
*between* files. A single `.mjs` file runs fine with zero imports (and you get a
bonus: top-level module code is automatically in strict mode and its variables
don't pollute the global scope). The moment your file grows past ~100 lines or
you write helpers you'd want to reuse — split it, and everything below applies.

## 3.2 Named exports — share several things

```js
// ── store.mjs ──────────────────────────────
export const taxRate = 0.13;

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

// private — NOT exported, invisible to other files
const secretMargin = 0.4;
```

```js
// ── app.mjs ────────────────────────────────
import { taxRate, formatPrice } from "./store.mjs";

console.log(formatPrice(10 * (1 + taxRate))); // $11.30
console.log(secretMargin); // ❌ ReferenceError — it was never exported
```

The `{ curly braces }` in a named import are **matching by name** — the names must
match the exported ones exactly (it looks like destructuring, and behaves similarly).

You can also export everything in one line at the bottom:

```js
const taxRate = 0.13;
function formatPrice(amount) { /* ... */ }

export { taxRate, formatPrice };
```

## 3.3 Default export — share ONE main thing

Each file may have **at most one** default export. When importing it, **you** choose the name and use **no braces**.

```js
// ── cart.mjs ───────────────────────────────
export default function createCart() {
  return { items: [], total: 0 };
}
```

```js
// ── app.mjs ────────────────────────────────
import createCart from "./cart.mjs";   // no braces, any name you like
import makeCart from "./cart.mjs";     // same thing — the name is up to you

const cart = createCart();
```

**Named vs default, side by side:**

```js
import defaultThing, { namedOne, namedTwo } from "./file.mjs"; // both at once
```

| | Named export | Default export |
|---|---|---|
| How many per file | as many as you like | exactly one |
| Import syntax | `import { exact, names }` | `import anyName` |
| Typical use | utils, constants, helpers | the file's "main" thing (e.g., a React component) |

## 3.4 Renaming and importing everything

```js
// rename on import (avoid name clashes)
import { formatPrice as money } from "./store.mjs";

// grab the whole module as one object
import * as store from "./store.mjs";
console.log(store.taxRate);
console.log(store.formatPrice(5));
```

## 3.5 Modules are scope, applied

Notice the pattern — this whole lesson is one idea:

- A **block** hides variables from the rest of the function.
- A **function** hides variables from the rest of the file.
- A **module** hides variables from the rest of the program.

Each level shares things on purpose (`return` for functions, `export` for modules)
and keeps everything else private. That's the core of writing code that doesn't
fall apart as it grows.

⭐ **React preview:** every React component you'll write is a function in its own
module file, `export default`-ed and imported where it's used. Master this now
and React file structure will feel obvious.

---

# ✏️ Exercises

**Scope**
1. Predict the output **before running**, then run it:
   ```js
   const x = 1;
   function a() {
     const x = 2;
     if (true) {
       const x = 3;
       console.log(x);
     }
     console.log(x);
   }
   a();
   console.log(x);
   ```
2. Take a program that uses a global `total` variable and refactor it so `total`
   is local and shared only via `return`.
3. Write one example where `var` leaks out of a block and fix it with `let`.

**JSON**
4. Create an object for your favorite movie (title, year, genres array, ratings object).
   Stringify it pretty-printed with 2-space indent, then parse it back and print one nested value.
5. Wrap `JSON.parse` of an invalid string in `try/catch` (sneak preview of error handling)
   and print a friendly message instead of crashing.
6. Use the stringify→parse round trip to make a copy of an object, change the copy,
   and prove the original is untouched.

**Modules**
7. Build `mathUtils.mjs` exporting `add`, `subtract` (named) and `multiply` (default).
   Import all three into `main.mjs` and use them.
8. Add a private helper inside `mathUtils.mjs` that is **not** exported. Confirm
   importing it from `main.mjs` fails.
9. Import your module with `import * as math from ...` and call the functions through the `math` object.

**Combine all three** 🏁
10. `library.mjs`: export an array of book objects and a `toJSON(books)` function that
    returns a pretty-printed JSON string (all internals locally scoped).
    `main.mjs`: import them, print the JSON, parse it back, and print every title with a loop.
