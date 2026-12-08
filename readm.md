
# React.js Learning Journey

A collection of React.js concepts, practical examples, and learning notes.

---

## Table of Contents

1. [Introduction to React](#1-introduction-to-react)
2. [React Development Environment](#2-react-development-environment)
3. [JSX](#3-jsx-javascript-xml)
4. [React Components](#4-react-components)
5. [React StrictMode](#5-react-strictmode)
6. [React Element Creation](#6-react-element-creation)
7. [React Rendering and createRoot](#7-react-rendering-and-createroot)
8. [Custom Rendering](#8-custom-rendering)
9. [State Management and useState](#9-state-management-and-usestate)
10. [State Updates and Re-rendering](#10-state-updates-and-re-rendering)
11. [Virtual DOM and Reconciliation](#11-virtual-dom-and-reconciliation)
12. [React Fiber Architecture](#12-react-fiber-architecture)
13. [Props in React](#13-props-in-react)

---

## 1. Introduction to React

### What is React?

- React is a JavaScript library used for building user interfaces.
- It follows a component-based architecture.
- Components are reusable and help manage UI efficiently.

### Why Should We Learn React?

- Industry demand and job opportunities.
- Building interactive user interfaces.
- Creating reusable components.
- Managing complex UI and application state.
- Making frontend development easier to manage.

### Why Was React Created?

React was developed by Facebook to solve problems related to UI consistency and managing complex user interfaces.

One example is the **Phantom Message (Ghost Message) Problem**.

A phantom message occurs when a notification shows a new message, but nothing new appears in the inbox due to synchronization issues.

React helps maintain synchronization between application state and UI.

- State → JavaScript
- UI → DOM

> React was not created solely to solve the phantom message problem. Its broader purpose is to simplify the development of complex and interactive user interfaces.

### React Ecosystem

- `react` → Core React library.
- `react-dom` → Used for web applications.
- `react-native` → Used for native mobile applications.

---

## 2. React Development Environment

### npm and npx

- **npm (Node Package Manager):** Used to install and manage JavaScript packages.
- **npx (Node Package Executor):** Used to execute packages without manually installing them globally.

### Vite

Vite is a frontend build tool used to create and run modern frontend applications.

### Vite Terminal Shortcuts

| Shortcut | Action |
|----------|--------|
| `r + Enter` | Restart server |
| `u + Enter` | Show server URL |
| `o + Enter` | Open in browser |
| `c + Enter` | Clear console |
| `q + Enter` | Quit server |

### manifest.json

`manifest.json` provides metadata about a web application.

It contains information such as:

- Application name
- Short name
- Icons
- Theme color
- Display mode

It is commonly used to configure Progressive Web Apps (PWAs).

---

## 3. JSX (JavaScript XML)

### What is JSX?

JSX is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript.

- JSX is not HTML.
- It makes UI code easier to write and understand.
- JSX is transformed into JavaScript by a compiler.

```jsx
function App() {
    return (
        <h1>Hello World</h1>
    )
}
```

### JSX Transformation

JSX is transformed into JavaScript instructions that React can use to create elements.

```jsx
<h1>Custom App</h1>
```

Conceptually, it is transformed into:

```javascript
React.createElement('h1', null, 'Custom App')
```

Modern React projects generally use the automatic JSX runtime, which uses `jsx()` or `jsxs()`.

### JSX Runtime

```javascript
import { jsx as _jsx } from 'react/jsx-runtime'
```

Modern React projects automatically handle this import, so we usually do not need to write it manually.

### JavaScript Inside JSX

JavaScript expressions can be written inside JSX using curly braces `{}`.

```jsx
const name = "Aditya"

function App() {
    return <h1>Hello {name}</h1>
}
```

- JavaScript inside JSX → Use `{}`.
- Multiline JSX → Commonly grouped using `()`.
- JSX supports expressions, not statements such as `if` or `for` directly.

### Comments in React

**Normal JavaScript comments:**

```javascript
// Single-line comment

/*
    Multiline comment
*/
```

**Comments inside JSX:**

```jsx
{/* This is a JSX comment */}
```

### className in JSX

JSX uses `className` instead of the HTML `class` attribute.

```jsx
<h1 className="heading">Hello React</h1>
```

### React Fragments

`<> </>` is called a React Fragment.

It allows us to group multiple JSX elements without adding an extra DOM element.

```jsx
function App() {
    return (
        <>
            <h1>Hello React</h1>
            <p>Learning React</p>
        </>
    )
}
```

---

## 4. React Components

### What are Components?

A component is a reusable piece of UI in React.

```jsx
function Practice() {
    return <h1>Hello React</h1>
}

export default Practice
```

**Important Points:**

- Components are reusable.
- Component names should start with an uppercase letter.
- `main.jsx` is generally the entry point of a React application, not necessarily a component.

### Children in React

Content written between the opening and closing component tags is passed as the `children` prop.

```jsx
<Practice>
    Any Text
</Practice>
```

Accessing children:

```jsx
function Practice({ children }) {
    return <h1>{children}</h1>
}
```

The text appears in the UI because we are rendering the `children` prop.

### Unidirectional Data Flow

React follows one-way data flow, where data generally flows from parent components to child components through props.

```text
App.jsx (Parent)
       |
       v
Practice.jsx (Child)
```

---

## 5. React StrictMode

`StrictMode` is a built-in React development tool that helps identify potential problems in an application.

- Highlights unsafe practices.
- Helps detect unexpected side effects.
- Provides additional development checks.
- Does not create an extra DOM element.

```jsx
import { StrictMode } from 'react'

<StrictMode>
    <App />
</StrictMode>
```

---

## 6. React Element Creation

### JSX vs React.createElement()

Both approaches can be used to create React elements.

**Using JSX:**

```jsx
const element = (
    <h1>Hello React</h1>
)
```

**Using React.createElement():**

```javascript
const element = React.createElement(
    'h1',
    null,
    'Hello React'
)
```

### React.createElement()

It is used to create React elements without writing JSX.

**Syntax:**

```javascript
React.createElement(
    type,
    props,
    ...children
)
```

- `type` → Defines the element type.
- `props` → Contains properties and attributes.
- `children` → Contains the content inside the element.

**Example:**

```javascript
import React from 'react'

const reactElement = React.createElement(
    'a',
    {
        href: 'https://google.com',
        target: '_blank'
    },
    'Click me to visit Google'
)
```

### Evaluated Expressions in JSX

JavaScript expressions can be evaluated inside JSX using `{}`.

```jsx
const anotherUser = "Dark Knight"

function App() {
    return (
        <h1>Hello {anotherUser}</h1>
    )
}
```

**Output:**

```text
Hello Dark Knight
```

### Multiple Children in React.createElement()

`React.createElement()` can accept multiple children as additional arguments.

```javascript
const anotherUser = "Dark Knight"

const reactElement = React.createElement(
    'a',
    {
        href: 'https://google.com',
        target: '_blank'
    },
    'Click me to visit Google',
    anotherUser
)
```

Both strings will be rendered as children of the anchor element.

---

## 7. React Rendering and createRoot

### What is createRoot()?

`createRoot()` creates a React root for displaying a React application inside a DOM element.

```jsx
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)
```

- `document.getElementById('root')` → Selects the root DOM element.
- `createRoot()` → Creates a React root.
- `.render()` → Renders the React element into the root.

### Rendering JSX and React.createElement()

React can render elements created using either JSX or `React.createElement()`.

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'

const anotherElement = (
    <a href="https://google.com" target="_blank">
        Click me to visit Google
    </a>
)

const anotherUser = "Dark Knight"

const reactElementdemo = React.createElement(
    'a',
    {
        href: 'https://google.com',
        target: '_blank'
    },
    'Click me to visit Google',
    anotherUser
)

createRoot(document.getElementById('root')).render(
    reactElementdemo
)
```

> JSX provides a readable way to describe UI, while React.createElement() provides a JavaScript API for creating React elements.

---

## 8. Custom Rendering

### What is Custom Rendering?

Custom rendering means creating our own function to convert a JavaScript object into an actual DOM element.

### React-like Element Structure

```javascript
const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank'
    },
    children: 'Click me to visit Google'
}
```

- `type` → Defines the HTML element.
- `props` → Contains element attributes.
- `children` → Contains element content.

### DOM Methods Used

| Method | Purpose |
|--------|---------|
| `document.createElement()` | Creates a DOM element |
| `innerHTML` | Sets HTML content |
| `textContent` | Sets plain text content |
| `setAttribute()` | Sets element attributes |
| `appendChild()` | Inserts an element into its parent |
| `document.querySelector()` | Selects an element using a CSS selector |

### Custom Renderer Implementation

```javascript
function customRender(reactElement, container) {

    const domElement = document.createElement(
        reactElement.type
    )

    domElement.textContent = reactElement.children

    for (const prop in reactElement.props) {

        if (prop === 'children') continue

        domElement.setAttribute(
            prop,
            reactElement.props[prop]
        )
    }

    container.appendChild(domElement)
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)
```

### Custom Renderer Flow

1. Receive the React-like element and container.
2. Create a DOM element using `createElement()`.
3. Set the content using `textContent`.
4. Iterate over the props using a `for...in` loop.
5. Apply attributes using `setAttribute()`.
6. Insert the element using `appendChild()`.

### Important Limitations

- This is a basic custom renderer, not the actual React rendering algorithm.
- `setAttribute()` does not correctly handle JavaScript event handler functions.
- `innerHTML` can introduce security risks with untrusted content.
- This implementation does not support nested component trees.
- Actual React uses advanced rendering and reconciliation mechanisms.

---

## 9. State Management and useState

### What is State?

State is a component's memory that stores information which can change over time.

When state changes, React schedules a re-render to update the UI.

### useState Hook

`useState` is a React Hook used to add state to functional components.

It returns an array containing:

- Current state value.
- Setter function to update the state.

**Syntax:**

```jsx
import { useState } from 'react'

const [counter, setCounter] = useState(5)
```

- `counter` → Current state value.
- `setCounter` → State setter function.
- `5` → Initial state value.

### Updating State

We should never directly modify React state.

**Incorrect:**

```javascript
counter = counter + 1
```

**Correct:**

```javascript
setCounter(counter + 1)
```

Calling the setter schedules a state update.

### Event Handling in React

React uses event handlers to handle user interactions.

```jsx
<button onClick={addValue}>
    Increase
</button>
```

- `onClick` → React event handler.
- `addValue` → Function executed when the button is clicked.

```jsx
onClick={addValue}    // Correct
onClick={addValue()}  // Calls the function during rendering
```

### Conditional State Updates

Conditions can be applied before updating state.

**Increment Counter:**

```javascript
const addValue = () => {
    if (counter < 20) {
        setCounter(counter + 1)
    }
}
```

**Decrement Counter:**

```javascript
const removeValue = () => {
    if (counter > 0) {
        setCounter(counter - 1)
    }
}
```

This ensures the counter remains between 0 and 20 during normal button clicks.

### Functional State Updates

When the next state depends on the previous state, functional updates are a safer approach.

```javascript
setCounter((prevCounter) => prevCounter + 1)
```

Here, `prevCounter` represents the previous state value in the update queue.

---

## 10. State Updates and Re-rendering

### State Updates Are Scheduled

React state updates are scheduled, which means the state variable does not immediately change inside the currently executing function.

- The setter schedules a state update.
- The current function continues using its existing state snapshot.
- React re-renders the component with the updated state.

```jsx
import { useState, useEffect } from 'react'

const [counter, setCounter] = useState(5)

const addValue = () => {
    setCounter(counter + 1)

    console.log(counter) // Previous value
}

useEffect(() => {
    console.log("Updated Counter:", counter)
}, [counter])
```

`useEffect()` can be used to observe the updated state after React commits the render.

### Re-rendering in React

During re-rendering:

1. The component function executes again.
2. React provides the updated state value.
3. React calculates the updated UI.
4. Necessary DOM changes are applied.

### Key Takeaways

- `useState()` → Creates component state.
- `setCounter()` → Schedules state updates.
- `onClick` → Handles click events.
- Conditional updates → Control the allowed state range.
- Functional updates → Calculate new state using previous state.
- Re-rendering → Calculates the updated UI.

---

## 11. Virtual DOM and Reconciliation

### Virtual DOM

The Virtual DOM is an in-memory representation of the user interface.

- React maintains a representation of the UI.
- When state or props change, React can render a new UI representation.
- React compares the previous and new representations.
- Necessary changes are applied to the actual DOM.

This comparison process is known as **Reconciliation**.

### Traditional Page Reload vs React

**Traditional Page Reload:**

- Reloads the entire page.
- Reconstructs the document.
- May download resources and execute scripts again.

**React:**

- Calculates the necessary UI changes.
- Updates the actual DOM without requiring a full page reload.

### Working Flow

```text
State / Props Update
         |
         v
New UI Representation
         |
         v
Reconciliation
         |
         v
Necessary DOM Updates
```

> React uses reconciliation to determine which parts of the UI need to change.

---

## 12. React Fiber Architecture

React Fiber is a reimplementation of React's core reconciliation architecture, introduced in React 16 to improve rendering performance and responsiveness.

### Key Features of React Fiber

- **Incremental Rendering:** Divides rendering work into smaller chunks.
- **Scheduling:** Determines when rendering work should be performed.
- **Prioritization:** Assigns priorities to different updates.
- **Pause and Resume:** Allows interruptible rendering work to be paused and resumed.
- **Abort and Reuse:** Discards outdated work or reuses completed work when possible.

Fiber helps improve responsiveness during user interactions, animations and complex UI updates.

### What is an Update?

An update is a change in the data used to render a React application, usually caused by changes in state or props.

An update can trigger a component re-render.

### Reconciliation

Reconciliation is the process React uses to compare the previous UI tree with the new UI tree and determine which parts need to change.

### Diffing Algorithm

Diffing is the process of identifying differences between the previous and new UI trees.

React follows two important rules:

- **Different element types:** React replaces the corresponding old subtree with a new one.
- **Keys:** React uses keys to identify and track elements in a list.

Keys should be stable, predictable and unique among siblings.

### Declarative Approach

React follows a declarative programming approach.

Developers describe what the UI should look like based on the current state, and React determines how to update the actual DOM.

### Key Takeaway

- Virtual DOM → Represents the UI.
- Reconciliation → Identifies required changes.
- Fiber → Manages and schedules rendering work.

**Reference:** [React Fiber Architecture — Andrew Clark](https://github.com/acdlite/react-fiber-architecture)

---

## 13. Props in React

### What are Props?

Props (Properties) are used to pass data from a parent component to a child component.

They make components dynamic and reusable.

### Passing Props (Parent Component)

**App.jsx**

```jsx
import Card from './components/card'

function App() {

    let myObj = {
        username: "Virat Kohli",
        age: 38
    }

    let myArr = ["Virat", "Rohit", "Dhoni", "Jadeja"]

    return (
        <Card
            college="UIT"
            someObj={myObj}
            someArr={myArr}
        />
    )
}

export default App
```

- Strings are passed directly using quotes.
- Objects, arrays and JavaScript expressions are passed using `{}`.

### Receiving Props (Child Component)

**card.jsx**

```jsx
function Card(props) {

    console.log(props)

    return (
        <>
            <h1>{props.college}</h1>
            <p>{props.someObj.username}</p>
            <p>{props.someArr[0]}</p>
        </>
    )
}

export default Card
```

React passes all props as a single object. Individual properties can be accessed using dot notation.

**Output:**

```text
UIT
Virat Kohli
Virat
```

### Props Destructuring

Destructuring allows us to access individual properties directly without repeatedly writing `props`.

```jsx
function Card({ college, someObj, someArr }) {

    return (
        <>
            <h1>{college}</h1>
            <p>{someObj.username}</p>
            <p>{someArr[0]}</p>
        </>
    )
}
```

### Default Values in Props

Default values are used when props are missing or undefined.

```jsx
function Card({
    college = "Default College",
    someObj = {},
    someArr = []
}) {
    return <h1>{college}</h1>
}
```

### Incorrect vs Correct Syntax

**Incorrect:**

```javascript
function Card(college, someObj, someArr)
```

**Correct:**

```javascript
function Card({ college, someObj, someArr })
```

React passes props as a single object, not as separate arguments. Curly braces are required to destructure the props object.

### Flow of Props

```text
App.jsx (Parent Component)
            |
            v
  college, someObj, someArr
            |
            v
card.jsx (Child Component)
```

### Key Points

- Props are read-only and should not be modified.
- Props follow one-way data flow (Parent → Child).
- Props support strings, numbers, objects, arrays and functions.
- Props make components reusable with different data.
- React passes props as a single object.
- Destructuring makes accessing props easier.

---


## ⭐ Important React Interview Question — State Batching & Functional State Updates

> [!IMPORTANT]
> What happens when we call `setCounter(counter + 1)` multiple times inside the same function? Why does the counter increase only by 1?

### 1. State Batching in React

Batching is a feature of React that groups multiple state updates together to avoid unnecessary re-renders and improve performance.

```jsx
const [counter, setCounter] = useState(5);

const addValue = () => {
    setCounter(counter + 1);
    setCounter(counter + 1);
    setCounter(counter + 1);
    setCounter(counter + 1);
};
```

**Expected Output:** 9  
**Actual Output:** 6

#### Why does this happen?

- React does not immediately update the state variable inside the running function.
- React queues the state updates and processes them after the event handler finishes.
- All four statements use the same counter value, which is `5`.

```jsx
setCounter(5 + 1); // 6
setCounter(5 + 1); // 6
setCounter(5 + 1); // 6
setCounter(5 + 1); // 6
```

Since all four statements request the same value, the final counter value becomes `6`.

---

### 2. Functional State Update (Callback Function)

> [!IMPORTANT]
> How can we update the counter multiple times using its previous state?

To solve this problem, we pass a callback function (also called an updater function) inside `setCounter()`.

#### Syntax

```jsx
setCounter((prevCounter) => {
    return prevCounter + 1;
});
```

We can also write it in a shorter form:

```jsx
setCounter(prevCounter => prevCounter + 1);
```

Both syntaxes work exactly the same way.

#### Example

```jsx
const [counter, setCounter] = useState(5);

const addValue = () => {
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
};
```

**Output: 9**

#### How does it work internally?

React stores these updater functions in a queue and processes them one by one. Each function receives the result of the previous update.

```text
Initial State : 5

First Update  : 5 + 1 = 6
Second Update : 6 + 1 = 7
Third Update  : 7 + 1 = 8
Fourth Update : 8 + 1 = 9

Final State   : 9
```

#### Important Points

- React automatically provides the previous pending state to the callback function.
- `prevCounter` is not a reserved keyword. We can use any variable name.
- If we use curly braces `{}`, we must explicitly return the updated value.
- React still uses batching, even when we use callback functions.

---

### 3. Normal State Update vs Functional State Update

| Normal State Update | Functional State Update |
|---|---|
| `setCounter(counter + 1)` | `setCounter(prev => prev + 1)` |
| Uses the current render's state | Uses the previous pending state |
| Uses the same value in every call | Uses the result of the previous update |
| Output: 6 | Output: 9 |
| Supports batching | Supports batching |

> [!NOTE]
> Batching does not mean that React ignores other state updates. It means that React groups multiple updates together before re-rendering the component.

> [!TIP]
> **Interview Key Takeaway:** Whenever the new state depends on the previous state, prefer using a functional state update to get the correct result.