// import {useEffect, useState} from "react";
// function App(){
//   const [count , setCount] = useState(0);

// const { useState, useEffect } = require("react")

//   useEffect(() => {
//       document.title = `count : ${count}`;// inside this function are the side effects that we want to React to execute
//       console.log("useEffect executed")
//     },[count]); // this is the dependency array this tells React when the effects should execute again
// //like here as the value of count increases it executes
//   return (
//     <div>
//       <h1>React hooks</h1>
//       <h2>Count : {count}</h2>
//       <button onClick = {() => setCount(count + 1)}>
//         Increase
//       </button>
//     </div>
//   );
// }
// export default App;


// import {useState , useEffect} from "react";
// import "./App.css";
// function App(){
//   const [second, setSeconds] = useState(0);
// useEffect(() => {
//   console.log("Timer started");
//   const timer = setInterval(() => {
//     console.log("Timer running");
//     setSeconds(prev => prev + 1);
//   }, 1000);
//   return () => {
//     console.log("Timer stopped");
//     clearInterval(timer);
//   };
// }, []);
//   return (  
//     <div>
//       <h1> react timer </h1>
//       <h2>{second} seconds</h2>
//       </div>
//   );
// }
// export default App;


//<<<<<<<<<<<<<<<<<--Timer-->>>>>>>>>>>>>>>>>>>>>>>>
// function App(){
  //   const [seconds,setSeconds] = useState(0);
  //   const [isRunning, setIsRunning] = useState(false);
  
  //   useEffect(() => {
    //     if(!isRunning){
      //       return;
      //     }
      //     const timer = setInterval(()=> {
        //       setSeconds((prev) => prev + 1);
        //     },1000);
        //     return () => {
          //       clearInterval(timer);
          //     };
          //   },[isRunning]);
          
          //   return(
            //     <div>
            //       <h1>React Timer</h1>
            //       <h2>{seconds} seconds</h2>
            //       <button onClick={() => setIsRunning(true)}>
            //         start
            //       </button>
            //        <button onClick={() => setIsRunning(false)}>
            //         stop
            //       </button>
            //       <button
            //         onClick={() => {
              //           setIsRunning(false);
              //           setSeconds(0);
              //         }}
              //       >
              //         Reset
              //       </button>
              //     </div>
              //   );
              // }
              // export default App;
              
              // <------------------using API------------------------>
              // function App(){
                //   const[users, setPokemon] = useState([]);
                //   const[loading , setLoading] = useState(true);
                //   const[error, setError] = useState("");
                
                //   useEffect(()=>{
                  //     async function fetchPokemon() {
                    //       try{
                      //         const response = await fetch(
                        //           "https://pokeapi.co/api/v2/pokemon?limit=100"
                        //         );
                        //         if(!response.ok){
                          //           throw new Error("Failed to fetch users");
                          //         }
                          //       const data = await response.json();
                          //       const randomIndex = Math.floor(Math.random() * data.results.length);
                          //       setPokemon([data.results[randomIndex]]);
                          //       }catch(err)
                          //       {
                            //         setError(err.message);
                            //       }
                            //       finally{
                              //         setLoading(false);
                              //       }
                              //     }
                              //     fetchPokemon();
                              //   },[]);
                              
                              //   if(loading){
                                //     return <h2>Loading users...</h2>;
//   }
//   if(error){
//     return <h2>Error : {error}</h2>;
//   }
//   return(
  //     <div>
  //       <h1>Pokemon Direcotry</h1>
  //       {users.length > 0 && (
    //         <div>
    //           <h3>{users[0].name}</h3>
    
    //           <img
    //             src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${users[0].url.split("/").filter(Boolean).pop()}.png`}
    //             alt={users[0].name}
    //           />
    //         </div>
    //       )}
    //     </div>
    //   );
    // }
    // export default App;
    
    // <---------Acessing DOM element --------------------->
    // import { useRef } from "react";
    // import "./App.css";
    // function App(){
      //   const inputRef = useRef(null); //creates a reference
      //   function focusInput(){
        //     inputRef.current.focus(); //give us the access to the actual DOM
        //   }
        //   return(
          //     <div>
          //       <h1>useRef</h1>
          //       <input 
          //         ref={inputRef} //connects it to the input element
          //         type="text"
          //         placeholder="enter name"
          //       />
          //       <button onClick={focusInput}>
          //         Focus input
          //       </button>
          //     </div>
          //   )
          // }
          // export default App;
          
// import {useState, useEffect, useRef} from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);

//   const refCount = useRef(0);

//   console.log("Component rendered");

//   return (
//     <div>
//       <h1>useState vs useRef</h1>

//       <h2>State Count: {count}</h2>

//       <button onClick={() => setCount(count + 1)}>
//         Increase State
//       </button>

//       <h2>Ref Count: {refCount.current}</h2>

//       <button
//         onClick={() => {
//           refCount.current++;
//           console.log("Ref Count:", refCount.current);
//         }}
//       >
//         Increase Ref
//       </button>
//     </div>
//   );
// }

// export default App;



// import { useState, useEffect, useRef } from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   const previousCount = useRef(null);
//   useEffect(() => {
//     previousCount.current = count;
//   }, [count]);
// return (
//     <div>
//       <h1>Previous Value Example</h1>
//       <h2>Current Count: {count}</h2>
//       <h2>Previous Count: {previousCount.current}</h2>
//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>
//     </div>
//   );
// }
// export default App;


// import { useState, useMemo } from "react";

// const products = [
//   { id: 1, name: "Laptop", price: 50000 },
//   { id: 2, name: "Mobile", price: 20000 },
//   { id: 3, name: "Keyboard", price: 1500 },
//   { id: 4, name: "Mouse", price: 800 },
//   { id: 5, name: "Monitor", price: 12000 },
//   { id: 6, name: "Headphones", price: 2500 }
// ];

// function App() {
//   const [search, setSearch] = useState("");
//   const [count, setCount] = useState(0);
//   console.log("Component rendered");
//   const filteredProducts = useMemo(() => {
//     console.log("Filtering products...");

//     return products.filter((product) => //product.filer check every product , includes checks wether the prductname contains the seach text it returns the array containing matching productts, usememo remembers that resulting array.
//       product.name.toLowerCase().includes(search.toLowerCase())
//     );
//   }, [search]); //here search because filtering depends on the seacrch value, if search 

//   const totalPrice = useMemo(() => {
//     console.log("Calculating total price...");

//     return filteredProducts.reduce(
//       (total, product) => total + product.price,
//       0
//     );
//   }, [filteredProducts]);

//   return (
//     <div>
//       <h1>Product Search</h1>
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />
//       <button onClick={() => setCount(count + 1)}>
//         Re-render: {count}
//       </button> 
//       <h2>Products</h2>
//       {filteredProducts.map((product) => (
//         <div key={product.id}>
//           {product.name} - ₹{product.price}
//         </div>
//       ))}

//       <h3>Total Price: ₹{totalPrice}</h3>
//     </div>
//   );
// }

// export default App;

// import { useState,useCallback } from "react";
// import Button from "./components/button";
// function App(){
//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("react");

//   console.log("Parent rendered");

//   const increaseCount = useCallback(() => {
//     setCount((prev) => prev + 1);
//   }, []);// here in this function without the call back the child is also called 

//   return (
//     <div>
//       <h1>useCallback Practice</h1>

//       <h2>Count: {count}</h2>

//       <Button onClick={increaseCount}>
//         Increase Count
//       </Button>

//       <hr />

//       <h2>Name: {name}</h2>

//       <button onClick={() => setName("MongoDB")}>
//         Change Name
//       </button>
//     </div>
//   );
// }
// export default App;

import useToggle from "./hooks/useToggle";
function App(){
  const[isVisible , toggleVisibility] = useToggle(false);
  
  return(
    <div>
      <h1>custom hook</h1>
      <button onClick={toggleVisibility}>
        {isVisible ? "HIDE" : "SHOW"}
      </button>
      {isVisible && <h2>Hello! I am visible</h2>}
    </div>
  )
}
export default App;