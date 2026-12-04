why should I learn React?
=> hype , job , trend , build UI , make easy to manage and build complete front-end.

why react was created?
=> to tackle a problem called phantom message problem or simple say that Ghost message problem. It is used to solve inconsistency in UI. It also solve syncing problem b/w DOM and State.

A phantom message on Facebook or Messenger happens when you get a notification badge or alert for a message, but nothing new shows up in your inbox. It is usually caused by filtered folders, deleted messages, or app sync bugs...

State -> JavaScript  
UI -> DOM


React is a library.


React --------------> 1. react-dom (when we work on web)
      --------------> 2. react-native (when we work on mobile applications)


npm --> node package manager
npx --> node package executer


Vite -->   Shortcuts
  press r + enter to restart the server
  press u + enter to show server url
  press o + enter to open in browser
  press c + enter to clear console
  press q + enter to quit


  manifest.json provides metadata used when your web app is installed on a
      user's mobile device or desktop. 

      <> ==> we call it fragment

~ StrictMode is a built-in React development tool that highlights potential bugs and unsafe practices in an      
  application.

~ any jsx which is responsible for generating UI is called as component. here , main.jsx is not a component cuz it 
  doesn't give any return function... Components are reusable...

~ Wherever you find a HTML type syntaxes or code in any file of react except index.html, we should not called it html
  we called it as JSX...

~ <Practice> Any Text </Practice>  => the text written b/w the initialization of the component, the text will not 
  appear on the website / console...

~ props : any parameter passed to a component. Props can be passed as an attribute in component.

~ B/w return and render function we write JavaScript code which is used to build the UI... and inside return function we write jsx...

JavaScript --> JSX => we use {} and similarly JSX -> JavaScript => we use ()...

It is uni-directional which means that the data is passed from parent to child here the parent is App.jsx and child is Practice.jsx...

A state is a place where all the data of an app or web site lives or placed...



Normal JavaScript -->	// comment
Multiline JavaScript	-->  /* comment */
Inside JSX --> 	{/* comment */}

we can directly import jsx -->
 import { jsx as _jsx} from "react/jsx-runtime.js"
 