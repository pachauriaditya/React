function customRender(reactElement,container){  // here we are creating a function customRender which takes  two parameters reactElement and container. reactElement is an object which contains type, props and children. container is the root div in index.html file where we want to render the reactElement.

   /*
    const domElement = document.createElement(reactElement.type); 
    // here we are creating a domElement using document.createElement() method and passing the type of reactElement as an argument. It will create a domElement of type 'a' in this case.

    domElement.innerHTML = reactElement.children;
     // here we are setting the innerHTML of the domElement with the value of children from reactElement.children 

    domElement.setAttribute('href', reactElement.props.href);   
    // here we are setting the href attribute of the domElement with the value of href from reactElement.props

    domElement.setAttribute('target' , reactElement.props.target);
     // here we are setting the target attribute of the domElement with the value of target from reactElement.props

    container.appendChild(domElement) 
    // here we are appending the domElement to the container which is root div in index.html file.

    */

 //Easy way to set the attributes of the domElement using for loop and setAttribute() method.

   const domElement = document.createElement(reactElement.type)

   domElement.innerHTML = reactElement.children

   for (const prop in reactElement.props) { // here we are using for loop to iterate over the props of reactElement and set the attributes of the domElement using setAttribute() method.

        if(prop == 'children') continue; // here we are checking if the prop is children then we will skip it because we have already set the innerHTML of the domElement with the value of children from reactElement.children.

        domElement.setAttribute(prop, reactElement.props[prop])  // here we are setting the attributes of the domElement with the value of props from reactElement.props using setAttribute() method.
   }
   container.appendChild(domElement)
}

const reactElement = {
    type : 'a', //type can be any tag like div, p, h1, h2, h3, a, button etc..
    props : {
        href : 'https://www.google.com',
        target : '_blank',
    },
    children : 'click me to visit google' // children can be any text or html element which we want to render inside the domElement.
}

const mainContainer = document.querySelector('#root') // here we are selecting the root div in index.html file using document.querySelector() method and storing it in mainContainer variable.

customRender(reactElement, mainContainer) // it means render the reactElement inside the mainContainer which is root div in index.html file...

// ----------------------------------------------------------------------------------------------------------

// // function customRender( reactElement , container){
// //     const domElement = document.createElement(reactElement.type);

// //     domElement.innerHTML = reactElement.children;

// //     domElement.setAttribute('href', reactElement.props.href);
// //     domElement.setAttribute('target', reactElement.props.target);
// //     container.appendChild(domElement);
// // }

// const domElement = document.createElement(reactElement.type);
// domElement.innerHTML = reactElement.children;

// for( const prop in reactElement.props){
//     if( prop == 'children') continue;
//     domElement.setAttribute(prop, reactElement.props[prop]);
// }
// container.appendChild(domElement);



// const reactElement1 = {
//     type : 'button',
//     props : {
//         onClick : () => alert('button clicked'),
//     },
//     children : 'click me to see alert'
//     }

// const mainContainer1 = document.querySelector('#root1')
// customRender(reactElement1, mainContainer1)
