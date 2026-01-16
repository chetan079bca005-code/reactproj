import React from "react";
import { useState } from "react";
function App() {

  let [counter, setCounter] = useState(5);

  // let counter = 5;

  const addValue = () => {
    // console.log("clicked", counter)
    // counter = counter + 1;
    setCounter(counter + 1);
  }


  const removeValue = () => {
    // console.log("clicked", counter)
    setCounter(counter - 1);
  }

  return (
    <>
    <h1>chetan koirala</h1>
    <h2>counter value:{counter}</h2>
    <button
    onClick={addValue}
    >Add value{counter}</button>
    <br />
    <button
    onClick={removeValue}
    >remove value{counter}</button>
    </>
   
  )
}


export default App
