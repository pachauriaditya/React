import Practice from "./Practice"
function App() {
  const username = "Bruce Wayne"

  return (
    <>
      <Practice/>
      <h1> The Batman is {username}</h1>  // the {username} is called as JSX  expression( Evaluated Expression). It is a way to embed JavaScript expressions inside JSX code. It allows us to dynamically render values based on the state or props of the component. In this particular case, we are rendering the value of the username variable inside the h1 tag.
 
    // we cannot use if else statement inside JSX code because it is not a valid JavaScript expression. Instead, we can use ternary operator or logical && operator to conditionally render elements based on certain conditions. In this particular case, we are using ternary operator to check if the username is equal to "Bruce Wayne" and render different elements accordingly.


      <p> I am the night, I am the Batman</p>
    </>
  )
}

export default App
