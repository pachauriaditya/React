# React.js Learning Journey

## 1. Introduction to React

### Why Should We Learn React?

- Industry demand and job opportunities.
- Building interactive user interfaces (UI).
- Making frontend development easier to manage.
- Creating reusable components.
- Managing complex UI and application state efficiently.
- Building complete frontend applications.

### Why Was React Created?

React was developed by Facebook to solve problems related to UI consistency and managing complex user interfaces.

One example is the **Phantom Message (Ghost Message) Problem**.

A phantom message occurs when a notification badge or alert shows a new message, but nothing new appears in the inbox. This can happen due to synchronization issues.

React helps maintain synchronization between application state and UI.

- State → JavaScript
- UI → DOM

**Note:** React was not created solely to solve the phantom message problem. Its broader purpose is to make building and maintaining complex, interactive user interfaces easier.

### What is React?

- React is a JavaScript library used for building user interfaces.
- It follows a component-based architecture.
- Components are reusable and help manage UI efficiently.

### React Ecosystem

React
- `react` → Core React library.
- `react-dom` → Used when working with web applications.
- `react-native` → Used when building native mobile applications.

---

## 2. React Development Environment

### npm and npx

- **npm (Node Package Manager):** Used to install and manage packages in a JavaScript project.
- **npx (Node Package Executor):** Used to execute packages without manually installing them globally.

### Vite

Vite is a frontend build tool used to create and run modern frontend applications.

### Vite Terminal Shortcuts

| Shortcut | Action |
|---|---|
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

It is commonly used to configure Progressive Web Apps (PWAs) when users install them on mobile devices or desktops.

---

## 3. JSX (JavaScript XML)

### What is JSX?

JSX is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript.

- JSX is not HTML.
- JSX makes UI code easier to write and understand.
- JSX is transformed into JavaScript by a compiler such as Babel or the JSX transform used by Vite.

Example:

```jsx
function App() {
    return (
        <h1>Hello World</h1>
    )
}
```

### JSX Transformation

When we write JSX, it is transformed into JavaScript instructions that React can use to create elements.

Conceptually:

```jsx
<h1>Custom App</h1>
```

Is transformed into something similar to:

```javascript
React.createElement('h1', null, 'Custom App');
```

**Note:** Modern React projects generally use the automatic JSX runtime, so the actual transformed code usually uses `jsx()` or `jsxs()` from `react/jsx-runtime`.

### JSX Runtime Import

JSX can be transformed using React's JSX runtime.

```javascript
import { jsx as _jsx } from 'react/jsx-runtime'
```

Modern React projects generally use the automatic JSX transform, so we usually don't need to write this import manually.

### JavaScript Inside JSX

JavaScript code can be written inside JSX using curly braces `{}`.

Example:

```jsx
const name = "Aditya"

function App() {
    return <h1>Hello {name}</h1>
}
```

- JavaScript → JSX: Use `{}` to embed JavaScript expressions inside JSX.
- JSX → JavaScript: JSX is transformed into JavaScript by the JSX compiler.
- Parentheses `()` are commonly used to group multiline JSX returned from a component.

**Important:** JSX curly braces allow JavaScript expressions, not statements such as `if` or `for` directly.

### Comments in React

**Normal JavaScript comments:**

```javascript
// Single-line comment

/*
Multiline
comment
*/
```

**Inside JSX:**

```jsx
{/* This is a JSX comment */}
```

### React Fragments

`<> </>` is called a **Fragment**.

It allows us to group multiple JSX elements without adding an extra DOM element.

Example:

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

Example:

```jsx
function Practice() {
    return <h1>Hello React</h1>
}

export default Practice
```

**Important:**
- Components are reusable.
- Component names should start with an uppercase letter.
- `main.jsx` is generally the entry point of a React application, not necessarily a component.

### Children in React

When we write:

```jsx
<Practice>
    Any Text
</Practice>
```

The text between the opening and closing component tags is passed as the `children` prop.

Example:

```jsx
function Practice({ children }) {
    return <h1>{children}</h1>
}
```

The text will appear in the UI because we are rendering `children`.

### Props (Properties)

Props are used to pass data from one component to another.

Example:

```jsx
function Practice(props) {
    return <h1>Hello {props.name}</h1>
}

function App() {
    return <Practice name="Aditya" />
}
```

**Important:**
- Props are passed as attributes.
- Props are read-only.
- Data generally flows from parent to child.

### Unidirectional Data Flow

React follows a unidirectional data flow.

This means data generally flows from parent components to child components through props.

Example:

`App.jsx` (Parent) → `Practice.jsx` (Child)

---

## 5. React Built-in Tools

### StrictMode

`StrictMode` is a built-in React development tool that helps identify potential problems in an application.

- Highlights unsafe practices.
- Helps detect unexpected side effects.
- Provides additional development checks.
- Does not render an extra DOM element.

Example:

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

`React.createElement()` is used to create a React element without writing JSX.

**Syntax:**

```javascript
React.createElement(
    type,
    props,
    ...children
)
```

It accepts three arguments:

- `type` → Defines the element type (a, div, h1, button, etc.).
- `props` → Contains properties and attributes.
- `children` → Contains the content inside the element.

Example:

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

We can use JavaScript expressions inside JSX using curly braces `{}`.

Example:

```jsx
const anotherUser = "Dark Knight"

function App() {
    return (
        <h1>Hello {anotherUser}</h1>
    )
}
```

Output:

```text
Hello Dark Knight
```

### Multiple Children in React.createElement()

React.createElement() can accept multiple children as additional arguments.

Example:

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

## 7. React Rendering and createRoot()

### What is createRoot()?

`createRoot()` creates a React root for displaying a React application inside a DOM element.

Example:

```jsx
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)
```

- `document.getElementById('root')` → Selects the root DOM element.
- `createRoot()` → Creates a React root.
- `.render()` → Renders the React element into that root.

### JSX and React.createElement() in Rendering

React can render elements created using JSX as well as `React.createElement()`.

Example:

```jsx
const anotherElement = (
    <a href="https://www.google.com" target="_blank">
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

**Key Takeaway:** JSX provides a readable way to describe UI, while React.createElement() provides a JavaScript API for creating React elements. Both produce React elements that React can render.

---

## 8. Understanding Custom Rendering

### What is Custom Rendering?

Custom rendering means creating our own function to convert a JavaScript object into an actual DOM element and display it inside a container.

React internally handles rendering, but here we are implementing a basic rendering mechanism using JavaScript DOM methods.

### React Element Structure

A React-like element can be represented as a JavaScript object containing three main properties:

```javascript
const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank',
    },
    children: 'Click me to visit Google'
}
```

- `type` → Defines which HTML element should be created.
- `props` → Contains attributes and other properties.
- `children` → Contains the content inside the element.

### document.createElement()

Used to create a new DOM element dynamically.

```javascript
const domElement = document.createElement(reactElement.type)
```

### innerHTML

Used to set the HTML content inside a DOM element.

```javascript
domElement.innerHTML = reactElement.children
```

**Note:** For plain text, `textContent` is generally safer than `innerHTML` because it doesn't interpret the content as HTML.

### setAttribute()

Used to set attributes of a DOM element.

```javascript
domElement.setAttribute('href', 'https://www.google.com')
```

In our custom renderer, we use a `for...in` loop to iterate over all properties.

```javascript
for (const prop in reactElement.props) {
    if (prop === 'children') continue

    domElement.setAttribute(
        prop,
        reactElement.props[prop]
    )
}
```

- `for...in` → Iterates over object properties.
- `prop` → Represents the current property name.
- `setAttribute()` → Sets the corresponding DOM attribute.
- `continue` → Skips the current iteration.

### appendChild()

Used to attach a newly created DOM element to an existing parent element.

```javascript
container.appendChild(domElement)
```

### document.querySelector()

Used to select an HTML element using a CSS selector.

```javascript
const mainContainer = document.querySelector('#root')
```

Here, `#root` selects the element having the ID `root` in `index.html`.

### Custom Renderer Flow

1. `customRender()` receives a React-like element object and a container.
2. `document.createElement()` creates the DOM element.
3. `innerHTML` sets its content.
4. A `for...in` loop iterates over the props.
5. `setAttribute()` applies the attributes.
6. `appendChild()` inserts the element into the container.

### Important Limitations

This is a basic custom renderer, not the actual React rendering algorithm.

- `setAttribute()` does not correctly handle event handlers such as `onClick` when passed as JavaScript functions.
- `innerHTML` can introduce security risks when used with untrusted content.
- This implementation handles simple elements and text children, not nested component trees.
- Actual React supports much more advanced rendering and reconciliation mechanisms.

---

## 9. State Management in React

### What is State?

State is a component's memory that stores information which can change over time.

When state changes, React schedules a re-render to update the UI.

### useState Hook

- `useState` is a React Hook used to add state to functional components.
- It returns an array containing the current state value and a setter function.
- The setter function is used to update the state.

**Syntax:**

```jsx
const [counter, setCounter] = useState(5)
```

- `counter` → Current state value.
- `setCounter` → Function to update the state.
- `5` → Initial state value.

### State Updates Using setState

We should never directly modify a React state variable.

❌ Incorrect:

```javascript
counter = counter + 1
```

✅ Correct:

```javascript
setCounter(counter + 1)
```

Calling the setter schedules a state update and React re-renders the component when required.

### Event Handling in React

React uses event handlers to handle user interactions such as clicks.

Example:

```jsx
<button onClick={addValue}>
    Increase
</button>
```

- `onClick` is a React event handler.
- `addValue` is the function executed when the button is clicked.
- We pass the function reference without calling it.

**Remember:**

```jsx
onClick={addValue}   // Correct
onClick={addValue()} // Not suitable for normal click handling
```

### Conditional State Updates

We can apply conditions before updating state.

**Increment Counter:**

```javascript
const addValue = () => {
    if(counter < 20) {
        setCounter(counter + 1)
    }
}
```

**Decrement Counter:**

```javascript
const removeValue = () => {
    if(counter > 0) {
        setCounter(counter - 1)
    }
}
```

This ensures:
- Counter cannot exceed 20.
- Counter cannot go below 0.

### Functional State Updates

When the next state depends on the previous state, functional updates are a safer approach, especially when multiple updates are queued.

Example:

```jsx
setCounter((prevCounter) => prevCounter + 1)
```

Here, `prevCounter` represents the previous state value.

---

## 10. State Updates and Re-rendering

### State Updates Are Asynchronous (Scheduled)

React state updates are scheduled, which means the state value does not update immediately after calling the setter function.

- `setCounter()` schedules a state update.
- The current function continues using the previous state value.
- React triggers a re-render with the updated state.
- To observe updated state values, use `useEffect()` with the state variable as a dependency.

**Example:**

```jsx
const [counter, setCounter] = useState(5)

const addValue = () => {
    setCounter(counter + 1)
    console.log(counter) // Logs the previous value
}

useEffect(() => {
    console.log("Updated Counter:", counter)
}, [counter])
```

### Re-rendering in React

Whenever a state update changes the state, React schedules a re-render of the component.

During re-rendering:
- The component function executes again.
- React gets the updated state value.
- The UI displays the updated value.

**Key Takeaways:**

- `useState()` → Creates component state.
- `setCounter()` → Updates state.
- `onClick` → Handles click events.
- Conditional updates → Control the allowed state range.
- Re-rendering → Updates the UI after state changes.
- Functional updates → Calculate new state using previous state.

---

## 11. Virtual DOM and React Reconciliation

React uses the concept of the **Virtual DOM** to efficiently update the UI.

- React maintains an in-memory representation of the UI.
- When state or props change, React renders a new UI representation.
- React compares the previous and new representations. This process is called **Reconciliation**.
- It determines the necessary changes and applies them to the actual DOM.

### Traditional Page Reload

- The browser reloads the page and reconstructs the document.
- The page may need to download resources and execute scripts again.

### React Virtual DOM

- React uses reconciliation to determine what needs to change.
- It applies necessary updates to the actual DOM without requiring a full page reload.

**Key Takeaway:** React uses reconciliation to efficiently update the UI by identifying changes between renders, rather than reloading the entire page.


## React Fiber Architecture

React Fiber is a reimplementation of React's core reconciliation algorithm, introduced in React 16 to improve rendering performance and UI responsiveness.

### 1. Key Features of React Fiber

- **Incremental Rendering:** Divides rendering work into smaller chunks instead of completing everything at once.
- **Scheduling:** Determines when rendering work should be performed.
- **Prioritization:** Assigns different priorities to different updates.
- **Pause and Resume:** Allows React to pause and resume interruptible rendering work.
- **Abort and Reuse:** Allows React to discard outdated work or reuse previously completed work when possible.

Fiber helps improve responsiveness during animations, gestures, user interactions and complex UI updates.

### 2. What is an Update?

An update is a change in the data used to render a React application, usually caused by a change in state or props.

An update can trigger a re-render of the component.

### 3. Reconciliation

Reconciliation is the algorithm React uses to compare the previous UI tree with the new UI tree and determine which parts need to be changed.

- React generates an in-memory representation of the UI.
- When an update occurs, React calculates a new UI representation.
- React compares the previous and new trees.
- Necessary changes are applied to the actual DOM.

### 4. Diffing Algorithm

Diffing is the process of identifying differences between the previous and new UI trees.

React follows two important rules:

- **Different element types:** React replaces the corresponding old subtree with a new one.
- **Keys:** React uses keys to identify and track elements in a list efficiently. Keys should be stable, predictable and unique among siblings.

### 5. Declarative Approach

React follows a declarative programming approach.

Developers describe what the UI should look like based on the current state, and React determines how to update the actual DOM.

**Key Takeaway:** Virtual DOM represents the UI, reconciliation identifies the required changes, and React Fiber manages rendering work efficiently.

**Reference:** [React Fiber Architecture — Andrew Clark](https://github.com/acdlite/react-fiber-architecture)


---


