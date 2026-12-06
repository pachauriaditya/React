import { useState } from 'react'  
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

 let [counter, setCounter] = useState(5) // so here we are using useState hook to create a state variable called counter and a function called setCounter to update the value of counter. The initial value of counter is set to 5.

  //let counter = 5
  const addValue = () =>{    
    if( counter < 20){
      setCounter(counter+1) // here we are calling the setCounter function to update the value of counter. This will trigger a re-render of the component and the new value of counter will be displayed on the screen. and we are also checking if the value of counter is less than 20 before incrementing it. This is to prevent the counter from going above 20.
    }
    
  }

  const removeValue = () =>{
    if( counter > 0){
      setCounter(counter-1) // here we are calling the setCounter function to update the value of counter. This will trigger a re-render of the component and the new value of counter will be displayed on the screen. and we are also checking if the value of counter is greater than 0 before decrementing it. This is to prevent the counter from going below 0.
    } 
   
  }

  return (  
    <>
      <h1>I am vengeance</h1>
      <h2>Counter value : {counter} </h2>

      <button onClick = {addValue} >
        Increase value{counter}
      </button>

      <br/>

      <button onClick = {removeValue}>
        Decrease value{counter}
      </button>

      <p>footer : {counter}</p>
    </>     
  )
}

export default App
