import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
  return (
    <div>
      
    { /* const reactElement = {
    type : 'a', 
    props : {
        href : 'https://www.google.com',
        target : '_blank',
    },
    children : 'click me to visit google';
   } */ }

// we don't use this commented syntax here  and React only under this kind of syntax... so React used Parsing to convert the JSX code into the above commented code and then React will render it on the DOM.

      <h1>Custom App</h1>
    </div>
  )
}

const anotherElement = (
  <a href="https://www.google.com" target="_blank">
    click me to visit google
  </a>
)
// here we are using JSX syntax to create a React element. It is similar to HTML syntax but it is not HTML. It is a syntax extension for JavaScript that allows us to write HTML-like code in our JavaScript files. In this particular case, we are creating an anchor tag with href and target attributes and a text content.

const anotherUser = "Dark Knight" // this is an evaluated expression


const reactElementdemo = React.createElement('a',
   { href: 'https://google.com', target : '_blank' }, 
   'click me to visit google',
   anotherUser // here anotherUser is a variable that holds a string value. It is passed as a child to the React.createElement() method. It will be rendered as a text content inside the anchor tag along with the other text content 'click me to visit google'.
)


//here we are using React.createElement() method to create a React element. It takes three arguments: the type of the element, the props (attributes) of the element, and the children (content) of the element. In this particular case, we are creating an anchor tag with href and target attributes and a text content.



createRoot(document.getElementById('root')).render(

  // <StrictMode>
    
  //   {/* Rendering MyApp inside StrictMode */}

  //   {/* MyApp() --> it can also execute like this */}
 
  //   // //it executes because it does not hold any key value pair like type, props and children. so React will understand it and render it on the DOM. but when we run the above commented code(ie, reactElement ) then it will not work because React only understand JSX syntax and not the above commented syntax. so we have to use JSX syntax to render the elements on the DOM.
   
  // <App/>

  //   <MyApp/>

  // </StrictMode>,

//  anotherElement

  reactElementdemo
)
// if we directly write ReactElement inside the render method then it will not work because React only understand JSX syntax and not the above commented syntax. so we have to use JSX syntax to render the elements on the DOM.


 